import { Form, Formik, Field } from "formik";
import axios from 'axios'; 
import { Link } from 'react-router-dom';

export default function LoginPage() {
  return (
    <div style={{ backgroundColor: '#F5F5F5', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', padding: '20px' }}>
      
      <Formik
        initialValues={{ email: "", password: "" }}
        onSubmit={async (values) => {
          try {
            const response = await axios.post('https://vcare.onrender.com/api/v1/auth/login', values);
            console.log("نجح الدخول!", response.data);
            alert("Welcome Back! Login Success");
          } catch (error) {
            console.error("خطأ في البيانات:", error.response?.data);
            alert("Error: " + (error.response?.data?.message || "Check your email/password"));
          }
        }}
      >
        <Form style={{ backgroundColor: 'white', padding: '40px', borderRadius: '12px', border: '1px solid #E91E63', width: '100%', maxWidth: '400px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' }}>
          
          <h2 style={{ color: '#E91E63', textAlign: 'center', marginBottom: '25px', fontWeight: 'bold' }}>Welcome Back!</h2>

          {/* Email Field */}
          <div style={{ marginBottom: '15px' }}>
            <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', fontWeight: '600' }}>Email</label>
            <Field
              name="email"
              type="email"
              placeholder="example@gmail.com"
              style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px', boxSizing: 'border-box' }}
            />
          </div>

          {/* Password Field */}
          <div style={{ marginBottom: '10px' }}>
            <label style={{ display: 'block', fontSize: '14px', marginBottom: '5px', fontWeight: '600' }}>Password</label>
            <Field
              name="password"
              type="password"
              placeholder="Enter password"
              style={{ width: '100%', padding: '10px', border: '1px solid #ddd', borderRadius: '5px', boxSizing: 'border-box' }}
            />
          </div>

          {/* Remember Me & Forgot Password */}
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', fontSize: '12px' }}>
            <label style={{ display: 'flex', alignItems: 'center', gap: '5px', cursor: 'pointer' }}>
              <Field type="checkbox" name="rememberMe" style={{ accentColor: '#E91E63' }} /> 
              Remember me
            </label>
            <a href="#" style={{ color: '#E91E63', textDecoration: 'none' }}>Forgot password?</a>
          </div>

          {/* Login Button */}
          <button type="submit" style={{ backgroundColor: '#E91E63', color: 'white', padding: '12px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}>
            Log in
          </button>

          <p style={{ textAlign: 'center', fontSize: '14px', marginTop: '15px' }}>
            Don't have an account? <Link to="/signup" style={{ color: '#E91E63', fontWeight: 'bold', textDecoration: 'none' }}>Signup</Link>
          </p>

          {/* Divider */}
          <div style={{ display: 'flex', alignItems: 'center', margin: '20px 0' }}>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#eee' }}></div>
            <span style={{ padding: '0 10px', color: '#999', fontSize: '13px', fontStyle: 'italic' }}>or</span>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#eee' }}></div>
          </div>

          {/* Social Buttons */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button type="button" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '10px', border: '1px solid #ddd', borderRadius: '5px', backgroundColor: 'white', cursor: 'pointer' }}>
              Login with Google
            </button>
            <button type="button" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '10px', border: '1px solid #ddd', borderRadius: '5px', backgroundColor: 'white', cursor: 'pointer' }}>
              Login with Facebook
            </button>
          </div>

        </Form>
      </Formik>
    </div>
  );
}