import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom'
import { login } from '../redux/features/userThunks';
import { LoaderIcon } from 'react-hot-toast';
import { toast } from 'sonner';
import { setUser } from '../redux/features/userSlice';


const Login = () => {

    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { isLoggedIn, user, logging } = useSelector((state) => state?.user);

    const [formData, setFormData] = useState({
        email: "",
        password: ""
    })

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.id]: e.target.value
        })
    }
    const handleSubmit = async (e) => {
        e.preventDefault();

        const response = await dispatch(login(formData));

        const { accessToken, user } = response.payload || {};

        if (response.meta.requestStatus === "rejected") {
            const error = response.payload;
            toast.error(error);
        } else {
            localStorage.setItem("accessToken", accessToken);
            await dispatch(setUser(user));
            toast.success("Login successfully...");
            navigate("/")
        }
    };

    return (
        <div className='flex justify-center items-center min-h-screen bg-pink-200 p-3'>
            <div className="w-full max-w-sm">

                <div className='text-center text-2xl font-bold py-3'>
                    Log in
                </div>

                {/*FORM START */}

                <form onSubmit={handleSubmit}>
                    <div className="flex flex-col gap-6">

                        <div className="grid gap-2">
                            <label htmlFor="email">Email</label>
                            <input
                                id="email"
                                type="email"
                                onChange={handleChange}
                                value={formData.email}
                                placeholder="Enter your email..."
                                required
                                className="border p-2 rounded"
                            />
                        </div>

                        <div className="grid gap-2">
                            <label htmlFor="password">Password</label>
                            <input
                                id="password"
                                type="password"
                                onChange={handleChange}
                                value={formData.password}
                                placeholder="Enter your password..."
                                required
                                className="border p-2 rounded"
                            />
                        </div>

                    </div>

                    {/* Buttons */}
                    <div className="flex flex-col gap-3 mt-4">
                        <button type="submit" className="w-full bg-blue-500 text-white py-2 rounded">
                            {logging ? "Logging in..." : "Login"}
                        </button>

                        <div className='flex gap-2 text-sm justify-center'>
                            <span>Don't have an account?</span>
                            <Link to="/signup" className="text-blue-600 hover:underline">
                                Signup
                            </Link>
                        </div>

                        <Link to={"/forgetPassword"} className="text-blue-600 hover:underline text-center">
                            Forgot Password?
                        </Link>
                    </div>

                </form>
            </div>


        </div>
    )
}

export default Login