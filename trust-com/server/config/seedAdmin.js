import Admin from '../models/Admin.js';

const DEFAULT_EMAIL = 'hifza@trustcom.admin';
const DEFAULT_PASSWORD = 'admin123';

export const seedDefaultAdmin = async () => {
  const exists = await Admin.findOne({ email: DEFAULT_EMAIL });
  if (!exists) {
    await Admin.create({
      name: 'Hifza',
      email: DEFAULT_EMAIL,
      password: DEFAULT_PASSWORD,
      role: 'Super Administrator',
    });
    console.log(`Default admin created → ${DEFAULT_EMAIL} / ${DEFAULT_PASSWORD}`);
  }
};

export { DEFAULT_EMAIL, DEFAULT_PASSWORD };
