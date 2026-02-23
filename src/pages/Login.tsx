import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Activity, Mail, Lock, Phone, ArrowRight, Eye, EyeOff, Stethoscope, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState<"doctor" | "patient">("doctor");
  const [method, setMethod] = useState<"email" | "otp">("email");
  const [showPassword, setShowPassword] = useState(false);
  const [otpSent, setOtpSent] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(role === "doctor" ? "/doctor/dashboard" : "/patient/dashboard");
  };

  const handleSendOTP = () => setOtpSent(true);

  return (
    <div className="min-h-screen flex bg-background">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary via-primary/90 to-accent" />
        <div className="absolute inset-0 retro-grid opacity-20" />
        <div className="relative z-10 flex flex-col justify-between p-12 text-primary-foreground">
          <a href="/" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm">
              <Activity className="h-6 w-6" />
            </div>
            <span className="text-2xl font-bold">MediSlot</span>
          </a>

          <div className="space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl xl:text-5xl font-bold leading-tight"
            >
              Smart Appointment
              <br />
              Management Portal
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-lg text-white/80 max-w-md"
            >
              Streamline your healthcare practice with intelligent scheduling, patient management, and real-time analytics.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="flex gap-8 pt-4"
            >
              {[
                { label: "Appointments", value: "10K+" },
                { label: "Doctors", value: "500+" },
                { label: "Branches", value: "120+" },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold">{stat.value}</div>
                  <div className="text-sm text-white/60">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </div>

          <p className="text-sm text-white/50">© 2026 MediSlot. All rights reserved.</p>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-md space-y-8"
        >
          {/* Mobile Logo */}
          <div className="lg:hidden flex items-center gap-2 mb-4">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Activity className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="font-bold text-xl gradient-text">MediSlot</span>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-foreground">Welcome back</h2>
            <p className="text-muted-foreground mt-2">Sign in to your account to continue</p>
          </div>

          {/* Role Selector */}
          <div className="flex gap-3">
            {[
              { key: "doctor" as const, icon: Stethoscope, label: "Doctor" },
              { key: "patient" as const, icon: User, label: "Patient" },
            ].map((r) => (
              <button
                key={r.key}
                onClick={() => setRole(r.key)}
                className={`flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl border-2 transition-all duration-300 ${
                  role === r.key
                    ? "border-primary bg-primary/10 text-primary shadow-md"
                    : "border-border bg-card hover:border-primary/30 text-muted-foreground"
                }`}
              >
                <r.icon className="h-5 w-5" />
                <span className="font-medium">{r.label}</span>
              </button>
            ))}
          </div>

          {/* Method Tabs */}
          <Tabs value={method} onValueChange={(v) => { setMethod(v as "email" | "otp"); setOtpSent(false); }}>
            <TabsList className="w-full bg-muted">
              <TabsTrigger value="email" className="flex-1 gap-2">
                <Mail className="h-4 w-4" /> Email & Password
              </TabsTrigger>
              <TabsTrigger value="otp" className="flex-1 gap-2">
                <Phone className="h-4 w-4" /> OTP Login
              </TabsTrigger>
            </TabsList>

            <AnimatePresence mode="wait">
              <TabsContent value="email" key="email">
                <motion.form
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  onSubmit={handleLogin}
                  className="space-y-5 mt-6"
                >
                  <div className="space-y-2">
                    <Label htmlFor="email">Email Address</Label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input id="email" type="email" placeholder="doctor@medislot.com" className="pl-10 h-12" required />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <Label htmlFor="password">Password</Label>
                      <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a>
                    </div>
                    <div className="relative">
                      <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                      <Input
                        id="password"
                        type={showPassword ? "text" : "password"}
                        placeholder="••••••••"
                        className="pl-10 pr-10 h-12"
                        required
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                  <Button type="submit" className="w-full h-12 text-base gap-2 group">
                    Sign In as {role === "doctor" ? "Doctor" : "Patient"}
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </Button>
                </motion.form>
              </TabsContent>

              <TabsContent value="otp" key="otp">
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-5 mt-6"
                >
                  {!otpSent ? (
                    <div className="space-y-5">
                      <div className="space-y-2">
                        <Label htmlFor="phone">Phone Number</Label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                          <Input id="phone" type="tel" placeholder="+91 98765 43210" className="pl-10 h-12" required />
                        </div>
                      </div>
                      <Button onClick={handleSendOTP} className="w-full h-12 text-base">
                        Send OTP
                      </Button>
                    </div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="space-y-5"
                    >
                      <div className="text-center space-y-2">
                        <p className="text-sm text-muted-foreground">Enter the 6-digit code sent to your phone</p>
                      </div>
                      <div className="flex justify-center">
                        <InputOTP maxLength={6}>
                          <InputOTPGroup>
                            {[0, 1, 2, 3, 4, 5].map((i) => (
                              <InputOTPSlot key={i} index={i} />
                            ))}
                          </InputOTPGroup>
                        </InputOTP>
                      </div>
                      <Button onClick={handleLogin} className="w-full h-12 text-base gap-2 group">
                        Verify & Sign In
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Button>
                      <button
                        onClick={() => setOtpSent(false)}
                        className="w-full text-sm text-muted-foreground hover:text-primary transition-colors"
                      >
                        Didn't receive code? Resend
                      </button>
                    </motion.div>
                  )}
                </motion.div>
              </TabsContent>
            </AnimatePresence>
          </Tabs>

          <p className="text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <a href="#" className="text-primary font-medium hover:underline">Contact Admin</a>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default Login;
