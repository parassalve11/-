"use client";

import { useQuery } from "@tanstack/react-query";
import { lazy, Suspense, useEffect } from "react";
import { Brand } from "./components/Brand";
import { useAppDispatch, useAppSelector } from "./hooks";
import { ApiError, apiRequest } from "./lib/api";
import { DashboardPage } from "./screens/DashboardPage";
import { LoginPage } from "./screens/LoginPage";
import { OnboardingPage } from "./screens/OnboardingPage";
import { signedOut, userUpdated } from "./store";
const AdminDashboardPage = lazy(
  () => import("./screens/AdminDashboardPage").then((module) => ({
    default: module.AdminDashboardPage
  }))
);
function App() {
  const dispatch = useAppDispatch();
  const { token, user } = useAppSelector((state) => state.auth);
  const profileQuery = useQuery({
    queryKey: ["profile", token],
    queryFn: () => apiRequest("/users/me", {
      token
    }),
    enabled: Boolean(token),
    retry: false
  });
  useEffect(() => {
    if (profileQuery.data?.user) {
      dispatch(userUpdated(profileQuery.data.user));
    }
  }, [dispatch, profileQuery.data]);
  useEffect(() => {
    if (profileQuery.error instanceof ApiError && profileQuery.error.status === 401) {
      dispatch(signedOut());
    }
  }, [dispatch, profileQuery.error]);
  if (!token) {
    return <LoginPage />;
  }
  const currentUser = user ?? profileQuery.data?.user;
  if (!currentUser) {
    return <main className="grid min-h-screen place-items-center bg-slate-50 text-slate-600">
        Loading your secure session…
      </main>;
  }
  if (!currentUser.name || currentUser.role === "patient" && !currentUser.consentGiven) {
    return <OnboardingPage token={token} user={currentUser} />;
  }
  if (currentUser.role === "admin") {
    return <Suspense
      fallback={<main className="grid min-h-screen place-items-center bg-slate-50 text-slate-600">
            Loading admin analytics…
          </main>}
    >
        <AdminDashboardPage token={token} user={currentUser} />
      </Suspense>;
  }
  if (currentUser.role === "patient") {
    return <DashboardPage token={token} user={currentUser} />;
  }
  return <main className="grid min-h-screen place-items-center bg-slate-50 px-5 text-center text-slate-700">
      <div>
        <Brand />
        <p className="mt-5">The lab partner workspace is scheduled for Phase 8.</p>
        <button
    className="mt-5 rounded-lg border border-slate-200 bg-white px-4 py-2 text-sm font-semibold"
    onClick={() => dispatch(signedOut())}
    type="button"
  >
          Sign out
        </button>
      </div>
    </main>;
}
export {
  App
};
