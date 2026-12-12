import { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import api from "../services/authAxios";
import authStore from '../pages/store/authStore'

const ProtectedLayout = () => {
  const user = authStore((state) => state.user);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user) {
      api.post("/logout")
        .finally(() => {
          navigate("/");
          window.location.reload();
        });
    }
  }, [user, navigate]);

  if (!user) return null;

  return <Outlet />;
};

export default ProtectedLayout;