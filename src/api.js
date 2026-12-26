const API_URL = "http://localhost:5000";

//---------- Login API -----------------
export async function loginUser(email, password) {
  try {
    const response = await fetch("http://localhost:5000/api/auth/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        password,
      }),
    });

    const data = await response.json();

    console.log("Backend response:", data);
    console.log("HTTP status:", response.status);

    if (!response.ok) {
      throw new Error(data.message || data.error || "Login failed");
    }

    return data;
  } catch (error) {
    console.error("Login API error:", error);
    throw error;
  }
}

// Get all products
export async function getProducts() {
  const response = await fetch(`${API_URL}/api/products`);

  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }

  const result = await response.json();

  return result.data;
}

// UPDATE PRODUCT
export async function updateProduct(id, productData) {
  const response = await fetch(`${API_URL}/api/products/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(productData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to update product");
  }

  return data;
}

// Get a single product by ID
export async function getProductById(id) {
  const response = await fetch(`${API_URL}/api/products/${id}`);

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Failed to fetch product"
    );
  }

  return result.data;
}



// New customer profile API

export async function getProfile() {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/api/users/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const contentType = response.headers.get("content-type");

  if (!contentType || !contentType.includes("application/json")) {
    throw new Error(
      "Backend returned HTML instead of JSON. Check API URL and routes.",
    );
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch profile");
  }

  return data.user;
}

//Customer Registration
export async function registerUser(name, email, password) {
  const response = await fetch(`${API_URL}/api/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify({
      name: name,
      email: email,
      password: password,
    }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Registration failed");
  }

  return data;
}

//placeOrder()

export const placeOrder = async (orderData) => {
  const token = localStorage.getItem("token");

  const response = await fetch(`${API_URL}/api/orders`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    },

    body: JSON.stringify(orderData),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to place order");
  }

  return result;
};

// My orders API
export async function getMyOrders(token) {
  const response = await fetch(`${API_URL}/api/orders/my-orders`, {
    method: "GET",

    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  // Check response type
  const contentType = response.headers.get("content-type");

  if (!contentType || !contentType.includes("application/json")) {
    const text = await response.text();

    console.error("Unexpected response:", text);

    throw new Error(
      "Backend returned HTML instead of JSON. Check the API route.",
    );
  }

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to fetch orders");
  }

  return data.orders;
}

// Add product
export async function addProduct(productData) {
  const response = await fetch(`${API_URL}/api/products`, {
    method: "POST",

    headers: {
      "Content-Type": "application/json",
    },

    body: JSON.stringify(productData),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to add product");
  }

  return data;
}


export const deleteProduct = async (id) => {
  const response = await fetch(
    `${API_URL}/api/products/${id}/delete`,
    {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
      },
    }
  );

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.message || "Failed to delete product");
  }

  return data;
};





// Soft delete
export const softDelete = async (id) => {
  const response = await fetch(
    `${API_URL}/api/products/${id}/delete`,
    { method: "PATCH" }
  );

  const data = await response.json();

  if (!response.ok) throw new Error(data.message);
  return data;
};


// Get recently deleted products
export const getRecentlyDeleted = async () => {
  const response = await fetch(
    `${API_URL}/api/products/recently-deleted`
  );

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || "Failed to fetch deleted products");
  }

  return result.data;
};



// Restore product
export const restoreProduct = async (id) => {
  const response = await fetch(
    `${API_URL}/api/products/${id}/restore`,
    { method: "PATCH" }
  );

  const data = await response.json();

  if (!response.ok) throw new Error(data.message);

  return data;
};

// Permanently delete
export const permanentlyDeleteProduct = async (id) => {
  const response = await fetch(
    `${API_URL}/api/products/${id}/permanent`,
    { method: "DELETE" }
  );

  const data = await response.json();

  if (!response.ok) throw new Error(data.message);

  return data;
};

// Get all orders (Admin)
export const getAllOrders = async () => {
  const response = await axios.get(
    `${API_URL}/admin/admin-orders`,
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
      },
    }
  );

  return response.data;
};


// Update order status (Admin)
export const updateOrderStatus = async (id, status) => {
  const response = await axios.put(
    `${API_URL}/admin/admin-orders/${id}/status`,
    { status },
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("adminToken")}`,
      },
    }
  );

  return response.data;
};