import { User, Service, Order, UserRole, OrderStatus } from '../types';
import { INITIAL_SERVICES, MOCK_USERS } from '../constants';

// Key names for LocalStorage
const KEYS = {
  USERS: 'ff_users',
  SERVICES: 'ff_services',
  ORDERS: 'ff_orders',
  CURRENT_USER: 'ff_session'
};

// Initialize Mock Data if empty
const init = () => {
  if (!localStorage.getItem(KEYS.SERVICES)) {
    localStorage.setItem(KEYS.SERVICES, JSON.stringify(INITIAL_SERVICES));
  }
  if (!localStorage.getItem(KEYS.USERS)) {
    localStorage.setItem(KEYS.USERS, JSON.stringify(MOCK_USERS)); // Insecure for real apps, okay for mock
  }
  if (!localStorage.getItem(KEYS.ORDERS)) {
    localStorage.setItem(KEYS.ORDERS, JSON.stringify([]));
  }
};

init();

export const db = {
  // Auth
  login: async (email: string, password: string): Promise<User | null> => {
    const users = JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
    // Simple mock password check
    const user = users.find((u: any) => u.email === email && u.passwordHash === password);
    if (user) {
      const safeUser = { ...user };
      delete safeUser.passwordHash;
      localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(safeUser));
      return safeUser;
    }
    return null;
  },

  register: async (email: string, password: string, name: string): Promise<User> => {
    const users = JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
    if (users.find((u: User) => u.email === email)) {
      throw new Error("User already exists");
    }
    const newUser = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name,
      role: UserRole.USER,
      balance: 0.00,
      passwordHash: password // Mock storage
    };
    users.push(newUser);
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
    const safeUser = { ...newUser };
    delete (safeUser as any).passwordHash;
    localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(safeUser));
    return safeUser;
  },

  logout: () => {
    localStorage.removeItem(KEYS.CURRENT_USER);
  },

  getSession: (): User | null => {
    const session = localStorage.getItem(KEYS.CURRENT_USER);
    return session ? JSON.parse(session) : null;
  },

  // Services
  getServices: (): Service[] => {
    return JSON.parse(localStorage.getItem(KEYS.SERVICES) || '[]');
  },

  addService: (service: Service) => {
    const services = db.getServices();
    services.push(service);
    localStorage.setItem(KEYS.SERVICES, JSON.stringify(services));
  },

  deleteService: (id: string) => {
    let services = db.getServices();
    services = services.filter(s => s.id !== id);
    localStorage.setItem(KEYS.SERVICES, JSON.stringify(services));
  },

  // Orders
  getOrders: (userId?: string): Order[] => {
    const orders = JSON.parse(localStorage.getItem(KEYS.ORDERS) || '[]');
    if (userId) {
      return orders.filter((o: Order) => o.userId === userId).reverse();
    }
    return orders.reverse(); // Admin sees all
  },

  createOrder: (userId: string, serviceId: string, link: string, quantity: number): Order => {
    const services = db.getServices();
    const service = services.find(s => s.id === serviceId);
    if (!service) throw new Error("Service not found");

    const users = JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
    const userIndex = users.findIndex((u: User) => u.id === userId);
    if (userIndex === -1) throw new Error("User not found");

    const cost = (service.rate * quantity) / 1000;
    
    if (users[userIndex].balance < cost) {
        throw new Error("Insufficient balance");
    }

    // Deduct balance
    users[userIndex].balance -= cost;
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
    
    // Update session if needed
    const session = db.getSession();
    if (session && session.id === userId) {
        session.balance -= cost;
        localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(session));
    }

    const newOrder: Order = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      userId,
      serviceId,
      serviceName: service.name,
      link,
      quantity,
      charge: cost,
      status: OrderStatus.PENDING,
      date: new Date().toISOString()
    };

    const orders = JSON.parse(localStorage.getItem(KEYS.ORDERS) || '[]');
    orders.push(newOrder);
    localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));

    return newOrder;
  },

  updateOrderStatus: (orderId: string, status: OrderStatus) => {
      const orders = JSON.parse(localStorage.getItem(KEYS.ORDERS) || '[]');
      const orderIndex = orders.findIndex((o: Order) => o.id === orderId);
      if (orderIndex > -1) {
          orders[orderIndex].status = status;
          localStorage.setItem(KEYS.ORDERS, JSON.stringify(orders));
      }
  },

  // Funds
  addFunds: (userId: string, amount: number) => {
      const users = JSON.parse(localStorage.getItem(KEYS.USERS) || '[]');
      const userIndex = users.findIndex((u: User) => u.id === userId);
      if (userIndex > -1) {
          users[userIndex].balance += amount;
          localStorage.setItem(KEYS.USERS, JSON.stringify(users));
          
          // Update session
          const session = db.getSession();
          if (session && session.id === userId) {
            session.balance += amount;
            localStorage.setItem(KEYS.CURRENT_USER, JSON.stringify(session));
          }
          return true;
      }
      return false;
  }
};
