import { Hono } from "npm:hono";
import { cors } from "npm:hono/cors";
import { logger } from "npm:hono/logger";
import * as kv from "./kv_store.tsx";
import { createClient } from "npm:@supabase/supabase-js@2";

const app = new Hono();

// Enable logger
app.use('*', logger(console.log));

// Enable CORS for all routes and methods
app.use(
  "/*",
  cors({
    origin: "*",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    exposeHeaders: ["Content-Length"],
    maxAge: 600,
  }),
);

// Health check endpoint
app.get("/make-server-ee45642d/health", (c) => {
  return c.json({ status: "ok" });
});

// Check email availability
app.post("/make-server-ee45642d/check-email", async (c) => {
  try {
    const { email } = await c.req.json();

    if (!email) {
      return c.json({ exists: false, error: "Invalid email" });
    }

    // Check if email exists in KV store
    const existingUser = await kv.get(`user:${email}`);

    return c.json({ exists: !!existingUser });
  } catch (error) {
    console.log("Email check error:", error);
    return c.json({ exists: false, error: "Check failed" }, 500);
  }
});

// Check nickname availability
app.post("/make-server-ee45642d/check-nickname", async (c) => {
  try {
    const { nickname } = await c.req.json();

    if (!nickname || nickname.length < 2 || nickname.length > 10) {
      return c.json({ available: false, error: "Invalid nickname length" });
    }

    // Check if nickname exists in KV store
    const existingNickname = await kv.get(`nickname:${nickname}`);

    return c.json({ available: !existingNickname });
  } catch (error) {
    console.log("Nickname check error:", error);
    return c.json({ available: false, error: "Check failed" }, 500);
  }
});

// Signup user (create auth account + profile)
app.post("/make-server-ee45642d/signup-user", async (c) => {
  try {
    const { email, password, nickname, agreeMarketing } = await c.req.json();

    if (!email || !password || !nickname) {
      return c.json({ error: "이메일, 비밀번호, 닉네임을 모두 입력해주세요" }, 400);
    }

    // Check environment variables
    const supabaseUrl = Deno.env.get('SUPABASE_URL');
    const serviceRoleKey = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY');

    if (!supabaseUrl || !serviceRoleKey) {
      console.log("Missing env vars - URL:", !!supabaseUrl, "Key:", !!serviceRoleKey);
      return c.json({ error: "서버 설정 오류입니다" }, 500);
    }

    // Create Supabase auth user
    const supabase = createClient(supabaseUrl, serviceRoleKey);

    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
      email,
      password,
      email_confirm: true, // Auto-confirm email since we're skipping email verification
    });

    if (authError) {
      console.log("Auth user creation error:", authError);

      // Handle specific error cases
      if (authError.message?.includes('already registered') || authError.message?.includes('already exists')) {
        return c.json({ error: "이미 가입된 이메일이에요" }, 400);
      }
      if (authError.message?.includes('password')) {
        return c.json({ error: "비밀번호가 요구사항을 충족하지 않아요" }, 400);
      }

      return c.json({ error: `계정 생성 실패: ${authError.message}` }, 500);
    }

    if (!authData?.user) {
      console.log("No user data returned");
      return c.json({ error: "계정이 생성되었지만 사용자 정보를 가져올 수 없어요" }, 500);
    }

    // Store user profile in KV
    const userProfile = {
      email,
      nickname,
      mannerTemp: 36.5,
      warningCount: 0,
      agreeMarketing,
      createdAt: new Date().toISOString(),
      userId: authData.user.id,
    };

    // Store by email
    await kv.set(`user:${email}`, JSON.stringify(userProfile));

    // Reserve nickname
    await kv.set(`nickname:${nickname}`, email);

    console.log("User created successfully:", email);
    return c.json({ success: true, profile: userProfile });
  } catch (error) {
    console.log("Signup error:", error);
    return c.json({ error: `회원가입 처리 중 오류: ${error.message || error}` }, 500);
  }
});

// Create user profile (legacy - kept for compatibility)
app.post("/make-server-ee45642d/create-user-profile", async (c) => {
  try {
    const { email, nickname, agreeMarketing } = await c.req.json();

    if (!email || !nickname) {
      return c.json({ error: "Missing required fields" }, 400);
    }

    // Store user profile in KV
    const userProfile = {
      email,
      nickname,
      mannerTemp: 36.5,
      warningCount: 0,
      agreeMarketing,
      createdAt: new Date().toISOString(),
    };

    // Store by email
    await kv.set(`user:${email}`, JSON.stringify(userProfile));

    // Reserve nickname
    await kv.set(`nickname:${nickname}`, email);

    return c.json({ success: true, profile: userProfile });
  } catch (error) {
    console.log("User profile creation error:", error);
    return c.json({ error: "Profile creation failed" }, 500);
  }
});

// Get user profile by email
app.post("/make-server-ee45642d/get-user-profile", async (c) => {
  try {
    const { email } = await c.req.json();

    if (!email) {
      return c.json({ error: "Email required" }, 400);
    }

    const profileData = await kv.get(`user:${email}`);

    if (!profileData) {
      return c.json({ error: "Profile not found" }, 404);
    }

    const profile = JSON.parse(profileData);
    return c.json({ profile });
  } catch (error) {
    console.log("Get user profile error:", error);
    return c.json({ error: "Failed to get profile" }, 500);
  }
});

Deno.serve(app.fetch);