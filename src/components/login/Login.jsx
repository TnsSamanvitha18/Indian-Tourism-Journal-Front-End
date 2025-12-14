import React from "react";
import { useForm } from "react-hook-form";
import "./Login.css";

function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = (data) => {
    console.log("User Logged In:", data);
  };
  return (
    <div className="login-container">
      <div className="login-card">
        <h2 className="text-center">Sign In</h2>
        <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input type="text" id="username" className="form-control" placeholder="Enter your username" {...register("username", { required: true, minLength: 5, maxLength: 10 })} />
            {errors.username?.type === "required" && (<p className="text-danger">*Username is required.</p>)}
            {errors.username?.type === "minLength" && (<p className="text-danger">*The Minimum Length of Username is 5.</p>)}
            {errors.username?.type === "maxLength" && (<p className="text-danger">*The Maximum Length of Username is 10.</p>)}
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" className="form-control" placeholder="Enter your password" {...register("password", { required: true, minLength: 8, maxLength: 12 })} />
            {errors.password?.type === "required" && (<p className="text-danger">*Password is required.</p>)}
            {errors.password?.type === "minLength" && (<p className="text-danger">*The Minimum Length of Password is 8.</p>)}
            {errors.password?.type === "maxLength" && (<p className="text-danger">*The Maximum Length of Password is 12.</p>)}
          </div>
          <button className="btn btn-primary btn-block" type="submit">Sign In</button>
        </form>
      </div>
    </div>
  );
}

export default Login;