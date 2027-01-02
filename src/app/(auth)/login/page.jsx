'use client';
import { useForm } from 'react-hook-form';

export default function LoginPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleLoginForm = (data) => console.log(data);
  return (
    <>
      <form onSubmit={handleSubmit(handleLoginForm)}>
        <section className="flex justify-center items-center min-h-dvh">
          <div className="flex flex-col gap-5">
            <h1 className="text-2xl font-semibold text-blue-500 text-center">Login Form</h1>
            {/* ============= email ========== */}
            <div>
              <label htmlFor="email">Email</label>
              <input
                className="border-2 ml-2 rounded-sm"
                id="email"
                type="email"
                aria-invalid={errors.email ? 'true' : 'false'}
                {...register('email', { required: 'Email is required' })}
              />
              {errors.email && <p role="alert">{errors.email.message}</p>}
            </div>

            {/* ============= password ========== */}
            <div>
              <label htmlFor="password">Password</label>
              <input
                className="border-2 ml-2 rounded-sm"
                id="password"
                type="password"
                aria-invalid={errors.password ? 'true' : 'false'}
                {...register('password', { required: 'Password is required' })}
              />
              {errors.password && <p role="alert">{errors.password.message}</p>}
            </div>

            <button className="bg-blue-400 px-2 py-1" type="submit">
              Submit
            </button>
          </div>
        </section>
      </form>
    </>
  );
}
