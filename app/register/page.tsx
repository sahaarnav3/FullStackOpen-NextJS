"use client"

import { registerUser } from "../actions/users"
import { useActionState } from "react"

export default function RegisterPage() {
  const [ state, formAction] = useActionState(registerUser, {error: "", values: {name : "", username: "", password: "", passwordConfirm: ""}});
  return (
    <div>
      <h2>Register</h2>
      <form action={formAction}>
        <div>
          <label>
            Name
            <input type="text" name="name" defaultValue={state?.values.name} required />
          </label>
        </div>
        <div>
          <label>
            Username
            <input type="text" name="username" defaultValue={state?.values.username} required />
          </label>
        </div>
        <div>
          <label>
            Password
            <input type="password" name="password" defaultValue={state?.values.password} required />
          </label>
        </div>
        <div>
          <label>
            Confirm Password
            <input type="password" name="passwordConfirm" defaultValue={state?.values.passwordConfirm} required />
          </label>
        </div>
        <button type="submit">Register</button>
        {state.error && <p style={{ color: "red" }}>{state.error}</p> }
      </form>
    </div>
  )
}