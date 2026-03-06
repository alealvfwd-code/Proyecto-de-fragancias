const API_URL = "http://localhost:3000/users";
const ADMIN_USERNAME = "Andrés"; // Nombre de usuario reservado para el admin, no se puede registrar ni eliminar

export const loginUser = async (username, password) => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Error de conexión con el servidor");
        const users = await response.json();

        const match = users.find(
            (u) => u.username === username && u.password === password
        );

        if (match) {
            return match;
        } else {
            throw new Error("Credenciales inválidas");
        }
    } catch (error) {
        console.error("Error logging in:", error);
        throw error;
    }
};

export const registerUser = async (userData) => {
    try {
        // Bloquear el registro con el username reservado del admin
        if (userData.username?.toLowerCase() === ADMIN_USERNAME.toLowerCase()) {
            throw new Error("Ese nombre de usuario no está disponible");
        }

        // Verificar si el username ya existe
        const checkUsernameResponse = await fetch(`${API_URL}?username=${userData.username}`);
        const existingUsersByUsername = await checkUsernameResponse.json();

        if (existingUsersByUsername.length > 0) {
            throw new Error("El nombre de usuario ya está registrado");
        }

        // Verificar si el email ya existe
        const checkEmailResponse = await fetch(`${API_URL}?email=${userData.email}`);
        const existingUsersByEmail = await checkEmailResponse.json();

        if (existingUsersByEmail.length > 0) {
            throw new Error("El correo electrónico ya está registrado");
        }

        // Crear nuevo usuario (cliente por defecto, nunca admin)
        const newUser = {
            ...userData,
            role: "client"
        };

        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(newUser)
        });

        if (!response.ok) throw new Error("Failed to register");
        return await response.json();
    } catch (error) {
        console.error("Error registering:", error);
        throw error;
    }
};

/**
 * Obtiene todos los usuarios registrados (solo para admin).
 */
export const getUsers = async () => {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error("Error al obtener usuarios");
        return await response.json();
    } catch (error) {
        console.error("Error getting users:", error);
        throw error;
    }
};

/**
 * Actualiza los datos de un usuario por su ID.
 */
export const updateUser = async (id, userData) => {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData)
        });
        if (!response.ok) throw new Error("Error al actualizar usuario");
        return await response.json();
    } catch (error) {
        console.error("Error updating user:", error);
        throw error;
    }
};

/**
 * Elimina un usuario por su ID (solo clientes, no admin).
 */
export const deleteUser = async (id) => {
    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });
        if (!response.ok) throw new Error("Error al eliminar usuario");
        return true;
    } catch (error) {
        console.error("Error deleting user:", error);
        throw error;
    }
};
