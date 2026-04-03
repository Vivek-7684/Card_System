import bcrypt from 'bcrypt';

const SALT_ROUNDS = 10;

const DUMMY_HASH = '$2b$10$abcdefghijklmnopqrstuvuuuuuuuuuuuuuuuuuuuuuuuuuuuuuuu';

export const hashPassword = (password: string): Promise<string> =>
    bcrypt.hash(password, SALT_ROUNDS);

export const comparePassword = (password: string, hash: string): Promise<boolean> =>
    bcrypt.compare(password, hash);

/** bcrypt even when user is not found  */
export const safeCompare = async (password: string, hash: string | null): Promise<boolean> => {
    const target = hash ?? DUMMY_HASH;
    const match  = await bcrypt.compare(password, target);
    return match && hash !== null;
};