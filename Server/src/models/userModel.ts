const connection = require('../config/db');

const getUserWithRolesandPermissions = async (email: string) => {
    const [rows] =
        await connection.execute(
            `Select 
            S.id, S.username, S.email, S.hash_password,
            UR.name as Role, RP.name as Permission, R.role_id, P.perm_id 
            from School_User S

            INNER Join 
            User_Role R ON R.user_id =  S.id  

            INNER Join 
            UserRole UR ON UR.id =  R.role_id

            INNER Join 
            Role_Permission P ON R.role_id =  P.role_id

            INNER Join 
            Permissions RP ON RP.id =  P.perm_id

            Where email = ?;
            `
            , [email]);

    const user = {
        id: rows[0].id,
        username: rows[0].username,
        email: rows[0].email,
        hash_password: rows[0].hash_password,
        role: rows[0].Role,
        permissions: rows.map((r: any) => r.Permission)
    };


    return rows.length > 0 ? user : undefined;
}

const findRole = async (role: string) => {
    const [rows] =
        await connection.execute(`
            select * from UserRole where name = ? `, [role]);

    return rows.length > 0 ? rows : undefined;
}

const createUser = async (name: string, email: string, password: string) => {

    // insert user
    const [rows] =
        await connection.execute(
            `insert into School_User (username,hash_password,email) values (?,?,?)`,
            [name, password, email]);

    // get user
    const [users] = await connection.execute(
        `SELECT id, username, email FROM School_User WHERE email = ?`,
        [email]
    );

    return rows.length > 0 ? users[0] : undefined;

}

const createUserRole = async (user_id: number, role_id: number) => {
    const [rows] =

        await connection.execute(
            `insert into User_Role (user_id, role_id) values (?,?)`,
            [user_id, role_id]
        );

    return rows.length > 0 ? rows : undefined;

}

// async function giveUser() {
//     const [rows] =
//         await connection.execute(
//             `Select 
//             S.id, S.username, S.email, S.hash_password,
//             UR.name as Role, RP.name as Permission, R.role_id, P.perm_id 
//             from School_User S

//             INNER Join 
//             User_Role R ON R.user_id =  S.id  

//             INNER Join 
//             UserRole UR ON UR.id =  R.role_id

//             INNER Join 
//             Role_Permission P ON R.role_id =  P.role_id

//             INNER Join 
//             Permissions RP ON RP.id =  P.perm_id

//             Where email = ?`, ['vivek@gmail.com']);
//     return rows;
// }

// giveUser().then(data => console.log(data));

module.exports = { getUserWithRolesandPermissions, findRole };