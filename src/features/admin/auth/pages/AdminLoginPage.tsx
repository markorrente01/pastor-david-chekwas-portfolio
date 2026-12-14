import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  ShieldCheck,
} from "lucide-react";
import { useLocation, useNavigate } from "react-router-dom";
import { useAdminAuth } from "../hooks/useAdminAuth";

type LoginLocationState = {
  from?: {
    pathname?: string;
  };
};

export function AdminLoginPage() {
  const { login, status } = useAdminAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const locationState = location.state as LoginLocationState | null;

  const destination =
    locationState?.from?.pathname?.startsWith("/admin/")
      ? locationState.from.pathname
      : "/admin/dashboard";

  useEffect(() => {
    if (status === "authenticated") {
      navigate("/admin/dashboard", { replace: true });
    }
  }, [status, navigate]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSubmitting(true);

    try {
      await login({
        email: email.trim(),
        password,
      });

      navigate(destination, { replace: true });
    } catch (loginError) {
      setError(
        loginError instanceof Error
          ? loginError.message
          : "Unable to sign in. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <main className="grid min-h-screen bg-[#f7f6f2] text-[#20201e] lg:grid-cols-[1.05fr_.95fr]">
      {/* Editorial panel */}
      <section className="relative hidden min-h-screen flex-col justify-between overflow-hidden bg-[#191a18] px-[8%] py-11 text-[#f5f3ed] lg:flex">
        <div className="pointer-events-none absolute -bottom-20 right-0 size-[480px] rounded-full bg-[#c99b42]/[0.07] blur-[100px]" />

        <div className="relative z-10 flex items-center gap-3">
          <span className="grid size-[42px] place-items-center rounded-[11px] border border-[#5b503b] text-[23px] font-semibold tracking-[-.08em]">
            D<span className="text-[#c99b42]">.</span>
          </span>
          <span className="flex flex-col gap-1">
            <strong className="text-[11px] font-semibold tracking-[.13em]">
              DAVID CHEKWAS
            </strong>
            <small className="text-[10px] tracking-[.18em] text-[#a7a49a]">
              ADMIN STUDIO
            </small>
          </span>
        </div>

        <div className="relative z-10 max-w-[600px] py-20">
          <span className="text-[11px] font-semibold tracking-[.17em] text-[#c99b42]">
            PRIVATE WORKSPACE
          </span>

          <h1 className="my-6 text-[clamp(44px,5.2vw,76px)] font-medium leading-[1.06] tracking-[-.065em]">
            Your work.
            <br />
            Your platform.
            <br />
            <em className="font-serif font-normal text-[#c99b42]">
              Your control.
            </em>
          </h1>

          <p className="max-w-[400px] text-[15px] leading-[1.8] text-[#aaa99f]">
            A focused space to manage the stories, ideas and experiences
            behind the David Chekwas platform.
          </p>
        </div>

        <div className="relative z-10 flex justify-between gap-4 text-[10px] tracking-[.1em] text-[#85847b]">
          <span>DAVID CHEKWAS · ADMIN STUDIO</span>
          <span>01 / PRIVATE ACCESS</span>
        </div>
      </section>

      {/* Login form panel */}
      <section className="flex min-h-screen flex-col justify-center px-6 py-9 sm:px-12 lg:px-[clamp(35px,7vw,105px)]">
        <div className="mx-auto w-full max-w-[430px]">
          <div className="mb-16 flex items-center gap-3 lg:hidden">
            <span className="grid size-[42px] place-items-center rounded-[11px] border border-[#d8d1c2] text-[23px] font-semibold tracking-[-.08em]">
              D<span className="text-[#c99b42]">.</span>
            </span>
            <span className="flex flex-col gap-1">
              <strong className="text-[11px] font-semibold tracking-[.13em]">
                DAVID CHEKWAS
              </strong>
              <small className="text-[10px] tracking-[.18em] text-[#85827a]">
                ADMIN STUDIO
              </small>
            </span>
          </div>

          <div className="mb-9">
            <span className="text-[11px] font-semibold tracking-[.17em] text-[#a98a51]">
              ADMINISTRATOR ACCESS
            </span>

            <h2 className="mb-2 mt-3 text-[clamp(32px,3.2vw,42px)] font-semibold tracking-[-.06em]">
              Welcome back.
            </h2>

            <p className="text-[14px] leading-[1.7] text-[#85827a]">
              Sign in with your administrator credentials to continue.
            </p>
          </div>

          <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
            <label className="flex flex-col gap-2">
              <span className="text-[13px] font-semibold text-[#45443e]">
                Email address
              </span>

              <div className="flex min-h-[51px] items-center gap-3 rounded-lg border border-[#e5e2da] bg-white px-4 text-[#99958b] transition-colors duration-200 focus-within:border-[#c5a66d] focus-within:ring-4 focus-within:ring-[#c99b42]/10">
                <Mail aria-hidden="true" size={17} />

                <input
                  autoComplete="username"
                  autoFocus
                  className="min-w-0 flex-1 bg-transparent text-[14px] text-[#292923] outline-none placeholder:text-[#aaa79e]"
                  disabled={submitting}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="owner@example.com"
                  required
                  type="email"
                  value={email}
                />
              </div>
            </label>

            <label className="flex flex-col gap-2">
              <span className="text-[13px] font-semibold text-[#45443e]">
                Password
              </span>

              <div className="flex min-h-[51px] items-center gap-3 rounded-lg border border-[#e5e2da] bg-white px-4 text-[#99958b] transition-colors duration-200 focus-within:border-[#c5a66d] focus-within:ring-4 focus-within:ring-[#c99b42]/10">
                <LockKeyhole aria-hidden="true" size={17} />

                <input
                  autoComplete="current-password"
                  className="min-w-0 flex-1 bg-transparent text-[14px] text-[#292923] outline-none placeholder:text-[#aaa79e]"
                  disabled={submitting}
                  onChange={(event) => setPassword(event.target.value)}
                  placeholder="Enter your password"
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                />

                <button
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="grid size-8 shrink-0 place-items-center rounded-md text-[#85827a] transition-colors hover:bg-[#f5f3ed] hover:text-[#292923]"
                  onClick={() => setShowPassword((visible) => !visible)}
                  type="button"
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>
            </label>

            {error && (
              <div
                className="rounded-lg border border-[#ead4d0] bg-[#fbf1ef] px-4 py-3 text-[13px] leading-relaxed text-[#a34f42]"
                role="alert"
              >
                {error}
              </div>
            )}

            <button
              className="flex min-h-[51px] items-center justify-between gap-4 rounded-lg border border-[#24241f] bg-[#24241f] px-4 text-[14px] font-semibold text-white transition-all duration-200 ease-out hover:-translate-y-px hover:border-[#3b392f] hover:bg-[#3b392f] disabled:cursor-not-allowed disabled:opacity-55 disabled:hover:translate-y-0"
              disabled={submitting || !email.trim() || !password}
              type="submit"
            >
              <span>{submitting ? "Signing you in..." : "Sign in to dashboard"}</span>
              <ArrowRight size={17} />
            </button>
          </form>

          <div className="mt-8 flex items-start gap-3 text-[12px] leading-[1.6] text-[#8b887f]">
            <ShieldCheck className="mt-0.5 shrink-0 text-[#9a865f]" size={17} />
            <span>
              Restricted access. Only authorised administrators can enter
              this workspace.
            </span>
          </div>

          <p className="mt-8 text-center text-[12px] leading-[1.8] text-[#a09d95]">
            Access is provisioned by the website owner.
            <br />
            There is no public registration.
          </p>
        </div>

        <div className="mx-auto mt-12 flex w-full max-w-[430px] justify-between gap-4 text-[10px] tracking-[.1em] text-[#a09d95]">
          <span>© {new Date().getFullYear()} David Chekwas</span>
          <span>ADMIN STUDIO</span>
        </div>
      </section>
    </main>
  );
}
