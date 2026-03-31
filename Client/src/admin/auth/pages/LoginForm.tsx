import AdminLoginForm from "/assets/admin_login_form.png";
import EyeOff from "/assets/eyeOff.png";
import EyeOn from "/assets/eyeOn.png";
import emailIcon from "/assets/emailIcon.png";
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema } from '../schema/loginSchema';
import type { loginType } from "../schema/loginSchema";
import useLogin from '../hooks/useLogin';

export default function Login() {

  const [showPassword, setShowPassword] = useState(false);

  const { login, isLoading } = useLogin();

  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<loginType>({ resolver: zodResolver(loginSchema), mode: "onChange" });

  const onSubmit = async (data: loginType) => {
    await login(data)
  };

  return (

    <main className="min-h-screen bg-[#1877F2]/[14%] flex items-center justify-center py-6">

      <section className="bg-[#FFFFFF] inset-shadow-2xs rounded-xl shadow-lg w-full h-auto max-w-md px-4 sm:px-6 overflow-y-auto py-6 mx-4 ">

        <div className="flex justify-center">
          <img src={AdminLoginForm} alt="Admin login Page" className="w-40 sm:w-52 md:w-66" />
        </div>

        <h1 className="text-[30px] font-bold text-center mb-5" style={{ fontFamily: "Inter" }}>Login</h1>

        {/* Form  */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

          {/* Email */}
          <div>
            <label className="sr-only">Email</label>
            <div className="relative">
              <input
                {...register('email')}
                type="text"
                placeholder="Email"
                className={`w-full border rounded-md p-3 pr-10 placeholder-[#000000] placeholder:font-normal outline outline-[#000000] focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.email ? 'border-red-500' : 'border-gray-400'}`}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7">
                <img src={emailIcon} className="w-full h-full object-cover" />
              </span>
            </div>
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="sr-only">Password</label>
            <div className="relative">
              <input
                {...register('password')}
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                className={`w-full border rounded-md p-3 pr-10 placeholder-[#000000] placeholder:font-normal outline outline-[#000000] focus:outline-none focus:ring-2 focus:ring-blue-500 ${errors.password ? 'outline-red-500' : 'outline-[#000000]'}`}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7">
                <img
                  src={showPassword ? EyeOff : EyeOn}
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={() => setShowPassword(!showPassword)}
                />
              </span>
            </div>
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isSubmitting || isLoading}
            className="w-full bg-gradient-to-r from-[#1877F2] to-[#3794E6] text-white py-3 rounded-md font-bold hover:opacity-90 disabled:opacity-60"
            style={{ fontFamily: "Inter" }}
          >
            {isSubmitting || isLoading ? 'Logging in...' : 'Login'}
          </button>

        </form>
      </section>
    </main>
  );
}