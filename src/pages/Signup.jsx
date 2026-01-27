import { Form, Formik, Field } from "formik";
import axios from 'axios'; 
import { Link } from 'react-router-dom';

export default function SignupPage() {
  const inputStyle = {
    width: '100%',
    padding: '10px',
    border: '1px solid #ddd',
    borderRadius: '5px',
    boxSizing: 'border-box',
    marginTop: '5px'
  };

  const labelStyle = {
    display: 'block',
    fontSize: '14px',
    fontWeight: '600',
    color: '#333'
  };

  return (
    <div style={{ backgroundColor: '#F5F5F5', minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'sans-serif', padding: '20px' }}>
      
      <Formik
        initialValues={{ firstName: "", lastName: "", email: "", password: "", confirmPassword: "" }}
        onSubmit={async (values) => {
          try {
            const response = await axios.post('https://vcare.onrender.com/api/v1/auth/register', values);
            console.log("تم إنشاء الحساب!", response.data);
            alert("Account Created Successfully!");
          } catch (error) {
            console.error("خطأ في التسجيل:", error.response?.data);
            alert("Error: " + (error.response?.data?.message || "Please check your data"));
          }
        }}
      >
        <Form style={{ backgroundColor: 'white', padding: '30px', borderRadius: '12px', border: '1px solid #E91E63', width: '100%', maxWidth: '450px', display: 'flex', flexDirection: 'column', boxShadow: '0 4px 10px rgba(0,0,0,0.1)' }}>
          
          <h2 style={{ color: '#E91E63', textAlign: 'center', marginBottom: '20px', fontWeight: 'bold' }}>Create Account</h2>

          {/* First Name & Last Name in one row */}
          <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>First Name</label>
              <Field name="firstName" placeholder="John" style={inputStyle} />
            </div>
            <div style={{ flex: 1 }}>
              <label style={labelStyle}>Last Name</label>
              <Field name="lastName" placeholder="Smith" style={inputStyle} />
            </div>
          </div>

          {/* Email */}
          <div style={{ marginBottom: '15px' }}>
            <label style={labelStyle}>Email</label>
            <Field name="email" type="email" placeholder="example@gmail.com" style={inputStyle} />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label style={labelStyle}>Password</label>
            <Field name="password" type="password" placeholder="Enter password" style={inputStyle} />
          </div>

          <div style={{ marginBottom: '20px' }}>
            <label style={labelStyle}>Confirm password</label>
            <Field name="confirmPassword" type="password" placeholder="Repeat password" style={inputStyle} />
          </div>

          <button type="submit" style={{ backgroundColor: '#E91E63', color: 'white', padding: '12px', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '16px' }}>
            Sign Up
          </button>

          <p style={{ textAlign: 'center', fontSize: '14px', marginTop: '15px' }}>
            Already have an account? <Link to="/" style={{ color: '#E91E63', fontWeight: 'bold', textDecoration: 'none' }}>Login</Link>
          </p>

          <div style={{ display: 'flex', alignItems: 'center', margin: '20px 0' }}>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#eee' }}></div>
            <span style={{ padding: '0 10px', color: '#999', fontSize: '12px' }}>or</span>
            <div style={{ flex: 1, height: '1px', backgroundColor: '#eee' }}></div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <button type="button" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '10px', border: '1px solid #ddd', borderRadius: '5px', backgroundColor: 'white', cursor: 'pointer', fontSize: '14px' }}>
              Sign up with Google
            </button>
            <button type="button" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px', padding: '10px', border: '1px solid #ddd', borderRadius: '5px', backgroundColor: 'white', cursor: 'pointer', fontSize: '14px' }}>
              Sign up with Facebook
            </button>
          </div>

        </Form>
      </Formik>
    </div>
  );
}