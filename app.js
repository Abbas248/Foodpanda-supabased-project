const supabaseUrl = "https://gzhlkbdpfwluesfvykhh.supabase.co";
const supabaseKey ="eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imd6aGxrYmRwZndsdWVzZnZ5a2hoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTU2NzYzMTMsImV4cCI6MjA3MTI1MjMxM30.R7yAPhpVR0VbepNoe9T-XSzRygJDw1MWAI_BjUKdg2Q";
const supabase = window.supabase.createClient(supabaseUrl, supabaseKey);
// -------- SIGNUP --------
document.getElementById("signupBtn")?.addEventListener("click", async () => {
  let name = document.getElementById("name")?.value;
  let email = document.getElementById("email")?.value;
  let password = document.getElementById("password")?.value;
  let message = document.getElementById("message");
  if (!email || !password || !name) {
    message.innerText = "Name, Email & Password are required!";
    return;
  }
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { name }, // store user metadata
    },
  });
  if (error) {
    message.innerText = error.message;
    console.error(error);
  } else {
    message.innerText = "Signup successful! Redirecting to login...";
    console.log(data);
    setTimeout(() => {
      location.href = "./login.html";
    }, 1500); // 1.5 sec baad redirect to login
  }
});
// -------- LOGIN --------
document.getElementById("loginBtn")?.addEventListener("click", async () => {
  let email = document.getElementById("loginemail")?.value;
  let password = document.getElementById("loginpass")?.value;
  let role = document.querySelector("input[name='role']:checked")?.value;
  let message = document.getElementById("message");
  if (!email || !password) {
    message.innerText = "Email & Password required!";
    return;
  }
  // agar role admin hai to pehle check karo koi aur admin login na ho
  if (role === "admin") {
    let { data: adminData } = await supabase
      .from("admin_status")
      .select("*")
      .eq("is_logged_in", true);
    if (adminData && adminData.length > 0) {
      message.innerText = "❌ Ek admin already logged in hai!";
      return;
    }
  }
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password,
  });
  if (error) {
    message.innerText = error.message;
    console.error(error);
  } else {
    message.innerText = "Login successful!";
    console.log(data);
    if (role === "admin") {
      // admin ko mark logged in
      await supabase.from("admin_status").upsert({
        admin_email: email,
        is_logged_in: true,
      });
      location.href = "./admin.html";
    } else {
      location.href = "./Customer.html";
    }
  }
});

