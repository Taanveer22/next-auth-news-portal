'use client';
import { useForm } from 'react-hook-form';

export default function SignupPage() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const handleSignupForm = (data) => console.log(data);
  return (
    <>
      <form onSubmit={handleSubmit(handleSignupForm)}>
        <section className="flex justify-center items-center min-h-dvh">
          <div className="flex flex-col gap-5">
            <h1 className="text-2xl font-semibold text-blue-500 text-center">Signup Form</h1>
            {/* ============= name ========== */}
            <div>
              <label htmlFor="name">Name</label>
              <input
                className="border-2 ml-2 rounded-sm"
                id="name"
                type="text"
                aria-invalid={errors.name ? 'true' : 'false'}
                {...register('name', { required: 'Name is required' })}
              />
              {errors.name && <p role="alert">{errors.name.message}</p>}
            </div>
            {/* ============= photo ========== */}
            <div>
              <label htmlFor="photo">Photo</label>
              <input
                className="border-2 ml-2 rounded-sm"
                id="photo"
                type="url"
                aria-invalid={errors.photo ? 'true' : 'false'}
                {...register('photo', { required: 'Photo is required' })}
              />
              {errors.photo && <p role="alert">{errors.photo.message}</p>}
            </div>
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
