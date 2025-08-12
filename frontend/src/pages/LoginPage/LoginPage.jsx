import AuthForm from '../../components/AuthForm/AuthForm';
import './LoginPage.css';

const LoginPage = () => {
  return (
    <div className="auth-page">
      <AuthForm type="login" />
    </div>
  );
};

export default LoginPage;