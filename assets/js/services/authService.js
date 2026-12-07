// LOGIN -> AXIOS (POST) | PERFIL -> FETCH (GET)
const authService = {
  login: (email, password) => axiosApi("/auth/login", "POST", { email, password }),
  profile: () => fetchApi("/auth/profile")
};
