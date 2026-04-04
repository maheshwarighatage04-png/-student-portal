// Mocking backend using localStorage since there is no Spring Boot server running on port 8080
const getLocalApps = () => JSON.parse(localStorage.getItem("mock_applications") || "[]");
const setLocalApps = (apps) => localStorage.setItem("mock_applications", JSON.stringify(apps));

const API = {
  get: async (url) => {
    if (url === "/applications") {
      return { data: getLocalApps() };
    }
  },
  post: async (url, data) => {
    if (url === "/applications") {
      const apps = getLocalApps();
      const newApp = { ...data, id: Date.now() };
      setLocalApps([...apps, newApp]);
      return { data: newApp };
    }
  },
  delete: async (url) => {
    if (url.startsWith("/applications/")) {
      const id = parseInt(url.split("/").pop());
      const apps = getLocalApps().filter(a => a.id !== id);
      setLocalApps(apps);
      return { data: { success: true } };
    }
  },
  patch: async (url) => {
    if (url.startsWith("/applications/")) {
      const parts = url.split("?");
      const id = parseInt(parts[0].split("/").pop());
      const statusParam = new URLSearchParams(parts[1] || "").get("status");
      
      const apps = getLocalApps().map(a => 
        a.id === id ? { ...a, status: statusParam } : a
      );
      setLocalApps(apps);
      return { data: { success: true } };
    }
  }
};

export default API;
