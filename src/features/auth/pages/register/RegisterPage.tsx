import { useState } from "react";
import { motion } from "framer-motion";
import {
  Eye,
  EyeOff,
  Lock,
  Mail,
  ArrowRight,
  Loader2,
  User,
  Github,
} from "lucide-react";
import { Button } from "@/shared/components/ui/button";
import { Input } from "@/shared/components/ui/input";
import { Label } from "@/shared/components/ui/label";
import { toast } from "sonner";
import { AuthContainer } from "@/features/auth/components/AuthContainer";
import { Link, useNavigate } from "react-router-dom";
import { useStoreAuth } from "@/features/auth/store/auth.store";
import { getAdditionalUserInfo, signInWithPopup, signOut } from "firebase/auth";
import type { FirebaseError } from "firebase/app";
import { auth, googleProvider, githubProvider } from "@/shared/firebase/config";

const getSocialAuthErrorMessage = (error: unknown, providerName: string): string => {
  const firebaseError = error as FirebaseError;

  switch (firebaseError?.code) {
    case "auth/unauthorized-domain":
      return "Dominio no autorizado. Agrega este dominio en Firebase > Authentication > Settings > Authorized domains.";
    case "auth/operation-not-allowed":
      return `${providerName} Sign-In no está habilitado. Actívalo en Firebase > Authentication > Sign-in method.`;
    case "auth/popup-blocked":
      return "El navegador bloqueó la ventana emergente. Habilita popups y vuelve a intentar.";
    case "auth/popup-closed-by-user":
      return `Cerraste la ventana de ${providerName} antes de completar el registro.`;
    case "auth/account-exists-with-different-credential":
      return "Ya existe una cuenta con este correo usando otro método de acceso.";
    case "auth/network-request-failed":
      return "Fallo de red al conectar con Firebase. Revisa tu conexión e inténtalo nuevamente.";
    default:
      return `Error Firebase: ${firebaseError?.code ?? "desconocido"}. Revisa la consola para más detalle.`;
  }
};

export const RegisterPage = () => {
  const { register, setFirebaseSession } = useStoreAuth();

  const navigate = useNavigate();

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget as HTMLFormElement);
    const fullName = formData.get("fullName") as string;
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;

    const isRegisterValid = await register(fullName, email, password);

    setIsLoading(false);

    if (isRegisterValid) {
      toast.success("Cuenta creada", {
        description: "Tu cuenta ha sido creada exitosamente.",
      });
      navigate("/");
    } else {
      toast.error("Error al crear cuenta", {
        description: "Revisa los datos e intenta de nuevo.",
      });
    }
  };

  const handleGithubRegister = async () => {
    setIsLoading(true);
    try {
      const result = await signInWithPopup(auth, githubProvider);
      const additionalUserInfo = getAdditionalUserInfo(result);

      if (!additionalUserInfo?.isNewUser) {
        await signOut(auth);
        toast.error("Esta cuenta de Github ya existe", {
          description:
            "Tu cuenta ya está registrada. Ve a iniciar sesión con Github desde Login.",
        });
        navigate("/auth/login");
        return;
      }

      const firebaseIdToken = await result.user.getIdToken();
      setFirebaseSession({
        token: firebaseIdToken,
        uid: result.user.uid,
        email: result.user.email ?? "",
        fullName: result.user.displayName ?? result.user.email ?? "Usuario Github",
      });

      toast.success("Cuenta de Github creada exitosamente", {
        description:
          `Bienvenido ${result.user.displayName ?? result.user.email ?? ""}`.trim(),
      });
      navigate("/");
    } catch (error) {
      console.error("Github register error:", error);
      toast.error("No se pudo registrar con Github", {
        description: getSocialAuthErrorMessage(error, "Github"),
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleGoogleRegister = async () => {
    setIsLoading(true);

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const additionalUserInfo = getAdditionalUserInfo(result);

      if (!additionalUserInfo?.isNewUser) {
        await signOut(auth);
        toast.error("Esta cuenta de Google ya existe", {
          description:
            "Tu cuenta ya está registrada. Ve a iniciar sesión con Google desde Login.",
        });
        navigate("/auth/login");
        return;
      }

      const firebaseIdToken = await result.user.getIdToken();
      setFirebaseSession({
        token: firebaseIdToken,
        uid: result.user.uid,
        email: result.user.email ?? "",
        fullName:
          result.user.displayName ?? result.user.email ?? "Usuario Google",
      });

      toast.success("Cuenta de Google creada exitosamente", {
        description:
          `Bienvenido ${result.user.displayName ?? result.user.email ?? ""}`.trim(),
      });
      navigate("/");
    } catch (error) {
      console.error("Google register error:", error);
      toast.error("No se pudo registrar con Google", {
        description: getSocialAuthErrorMessage(error, "Google"),
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <AuthContainer>
      <div className="space-y-6">
        <div className="text-center">
          <h2 className="text-2xl font-semibold text-bunker-light tracking-wide">
            Crear Cuenta
          </h2>
          <p className="text-bunker-gray text-sm mt-2">
            Completa el formulario para registrarte
          </p>
        </div>

        <motion.form
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.4 }}
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <div>
            <Label className="text-bunker-gray text-xs tracking-widest uppercase mb-2 block">
              Nombre completo
            </Label>
            <div className="relative bunker-input-focus rounded-xl">
              <User className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-bunker-gray/50" />
              <Input
                type="text"
                placeholder="Tu nombre"
                name="fullName"
                className="bg-bunker-dark/50 border-bunker-border/30 text-bunker-light placeholder:text-bunker-gray/50 h-12 rounded-xl pl-11 focus-visible:ring-bunker-border/50 focus-visible:ring-offset-0"
                required
              />
            </div>
          </div>

          <div>
            <Label className="text-bunker-gray text-xs tracking-widest uppercase mb-2 block">
              Email
            </Label>
            <div className="relative bunker-input-focus rounded-xl">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-bunker-gray/50" />
              <Input
                type="email"
                placeholder="tu@email.com"
                name="email"
                className="bg-bunker-dark/50 border-bunker-border/30 text-bunker-light placeholder:text-bunker-gray/50 h-12 rounded-xl pl-11 focus-visible:ring-bunker-border/50 focus-visible:ring-offset-0"
                required
              />
            </div>
          </div>

          <div>
            <Label className="text-bunker-gray text-xs tracking-widest uppercase mb-2 block">
              Contraseña
            </Label>
            <div className="relative bunker-input-focus rounded-xl">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-bunker-gray/50" />
              <Input
                type={showPassword ? "text" : "password"}
                placeholder="••••••••"
                name="password"
                className="bg-bunker-dark/50 border-bunker-border/30 text-bunker-light placeholder:text-bunker-gray/50 h-12 rounded-xl pl-11 pr-11 focus-visible:ring-bunker-border/50 focus-visible:ring-offset-0"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-bunker-gray/50 hover:text-bunker-light transition-colors"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}>
            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-bunker-light text-bunker-dark hover:bg-bunker-light/90 rounded-xl font-semibold tracking-wide text-sm group transition-all duration-300 cursor-pointer"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  Crear cuenta
                  <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                </>
              )}
            </Button>
          </motion.div>
        </motion.form>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <div className="flex-1 h-[1px] bg-bunker-border/30" />
          <span className="text-bunker-gray text-xs tracking-widest">O</span>
          <div className="flex-1 h-[1px] bg-bunker-border/30" />
        </div>

        {/* Social */}
        <div className="flex flex-col gap-2">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Button
              variant="outline"
              type="button"
              disabled={isLoading}
              onClick={handleGoogleRegister}
              className="w-full h-12 bg-transparent border-bunker-border/30 text-bunker-light hover:bg-bunker-border/10 hover:text-bunker-light rounded-xl tracking-wide text-sm cursor-pointer"
            >
              <svg className="w-5 h-5 mr-3" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z"
                />
                <path
                  fill="currentColor"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                />
                <path
                  fill="currentColor"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="currentColor"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Registrarme con Google
            </Button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            <Button
              variant="outline"
              type="button"
              disabled={isLoading}
              onClick={handleGithubRegister}
              className="w-full h-12 bg-transparent border-bunker-border/30 text-bunker-light hover:bg-bunker-border/10 hover:text-bunker-light rounded-xl tracking-wide text-sm cursor-pointer"
            >
              <Github className="w-5 h-5 mr-3" />
              Registrarme con Github
            </Button>
          </motion.div>
        </div>

        {/* Link to Login */}
        <div className="text-center mt-6">
          <p className="text-bunker-gray text-sm">
            ¿Ya tienes una cuenta?{" "}
            <Link
              to="/auth/login"
              className="text-bunker-light hover:underline underline-offset-4 font-medium cursor-pointer"
            >
              Inicia sesión
            </Link>
          </p>
        </div>
      </div>
    </AuthContainer>
  );
};
