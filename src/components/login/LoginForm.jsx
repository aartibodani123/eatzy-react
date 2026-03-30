import React, { useState } from "react";
import { useForm } from "react-hook-form";
import InputField from "../common/InputField";
import axios from "axios";
import "../../styles/auth.css";
import { useNavigate } from "react-router-dom";

function LoginForm() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm();

    const navigate = useNavigate();
    const [errorMsg, setErrorMsg] = useState("");

    const onSubmit = async (data) => {
        setErrorMsg(""); // clear previous error

        const cleanedData = {
            email: data.email,
            password: data.password,
        };

        console.log("Sending:", cleanedData);

        try {
            const response = await axios.post(
                "http://localhost:8080/auth/login",
                cleanedData
            );

            const { token, role } = response.data;

            localStorage.setItem("token", token);
            axios.defaults.headers.common["Authorization"] =
                                `Bearer ${token}`;
            const cleanRole = role.replace("ROLE_", "");
            localStorage.setItem("role", cleanRole);

            const routeMap = {
                ADMIN: "/admin/dashboard",
                RESTAURANT_OWNER: "/restaurant/dashboard",
                CUSTOMER: "/customer/dashboard",
            };

            navigate(routeMap[cleanRole]);
        } catch (error) {
            const msg =
                error.response?.data?.error ||
                "Invalid email or password";

            setErrorMsg(msg);
        }
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)}>
            <div className="input-row">
                <InputField
                    label="Email Address"
                    name="email"
                    register={register}
                    errors={errors}
                    validation={{
                        required: "Email is required",
                    }}
                />

                <InputField
                    label="Password"
                    name="password"
                    type="password"
                    register={register}
                    errors={errors}
                    validation={{
                        required: "Password is required",
                    }}
                />
            </div>

            {/* 🔴 Error Message */}
            {errorMsg && (
                <div className="error-text">
                    {errorMsg}
                </div>
            )}

            <button type="submit">Sign in</button>
        </form>
    );
}

export default LoginForm;