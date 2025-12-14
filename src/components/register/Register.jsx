import React from "react";
import { useForm } from "react-hook-form";
import "./Register.css";
import 'bootstrap/dist/css/bootstrap.css';
function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const onSubmit = (data) => {
    console.log("User Registered:", data);
  };
  return (
    <div className="register-container">
      <div className="register-card">
        <h2 className="text-center">Create an Account</h2>
        <form className="register-form" onSubmit={handleSubmit(onSubmit)}>
          <div className="form-group">
            <label htmlFor="username">Username</label>
            <input type="text" id="username" className="form-control" placeholder="Enter your username" {...register("username", { required: true ,minLength:5,maxLength:10})}/>
            {errors.username?.type === "required" && (<p className="text-danger">*Username is required.</p>)}
            {errors.username?.type === "minLength" && (<p className="text-danger">*The Minimum Length of Username is 5.</p>)}
            {errors.username?.type === "maxLength" && (<p className="text-danger">*The Maximum Length of Username is 10.</p>)}
          </div>
          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input type="password" id="password" className="form-control" placeholder="Enter your password" {...register("password", { required: true,minLength:8,maxLength:12 })}/>
            {errors.password?.type === "required" && (<p className="text-danger">*Password is required</p>)}
            {errors.password?.type === "minLength" && (<p className="text-danger">*The Minimum Length of Password is 8.</p>)}
            {errors.password?.type === "maxLength" && (<p className="text-danger">*The Maximum Length of Password is 12.</p>)}
          </div>
          <div className="form-group">
            <label htmlFor="email">Email</label>
            <input type="email" id="email" className="form-control" placeholder="Enter your email" {...register("email", { required: true })}/>
            {errors.email?.type === "required" && (<p className="text-danger">*Email is required</p>)}
          </div>
          <div className="form-group">
            <label htmlFor="mobile">Mobile Number</label>
            <input type="number" id="mobile" className="form-control" placeholder="Enter your mobile number" {...register("mobile", { required: true ,minLength:10,maxLength:10})}/>
            {errors.mobile?.type === "required" && (<p className="text-danger">*Mobile number is required</p>)}
            {errors.mobile?.type === "minLength" && (<p className="text-danger">*The Minimum Length of Mobile Number is 10.</p>)}
            {errors.mobile?.type === "maxLength" && (<p className="text-danger">*The Maximum Length of Mobile Number is 10.</p>)}            
            </div>
          <button className="btn btn-primary btn-block" type="submit">Register</button>
        </form>
      </div>
    </div>
  );
}
export default Register;