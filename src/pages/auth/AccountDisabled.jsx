import React from "react";
import { useNavigate } from "react-router-dom";
import Button from "@/components/ui/Button";
import { ROUTES } from "@/routes/routeConstants";
import { Lock } from "lucide-react";
import { useAuth } from "@/context/AuthContext";

export default function AccountDisabled() {
  const navigate = useNavigate();
  const { signOut } = useAuth();
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-background">
      <div className="w-full max-w-sm space-y-8">
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <div className="h-16 w-16 rounded-full bg-error/10 flex items-center justify-center">
              <Lock className="h-8 w-8 text-error" />
            </div>
          </div>

          <div className="space-y-2">
            <h1 className="text-3xl font-bold text-textPrimary">Account unavailable</h1>
            <p className="text-textSecondary">
              Your EmptyFill account is currently inactive or suspended. Please contact your
              administrator.
            </p>
          </div>
        </div>

        <Button className="w-full" onClick={async () => { await signOut(); navigate(ROUTES.LOGIN, { replace: true }); }}>Back to Login</Button>
      </div>
    </div>
  );
}
