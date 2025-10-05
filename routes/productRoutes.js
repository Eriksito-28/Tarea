import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

// ✅ Ruta para exportar productos como archivo JSON
router.get('/export', async (req, res) => {
  try {
    const products = await Product.find();
    res.setHeader('Content-Disposition', 'attachment; filename=productos.json');
    res.setHeader('Content-Type', 'application/json');
    res.send(JSON.stringify(products, null, 2));
  } catch (err) {
    res.status(500).json({ message: 'Error al exportar productos', error: err.message });
  }
});

// GET todos
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: 'Error al obtener productos', error: err.message });
  }
});

// GET uno
router.get('/:id', async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json(product);
  } catch {
    res.status(400).json({ message: 'ID inválido' });
  }
});

// POST
router.post('/', async (req, res) => {
  try {
    const { name, price } = req.body;
    if (!name || name.trim() === '') {
      return res.status(400).json({ message: 'El nombre es obligatorio' });
    }
    if (price == null || price < 0) {
      return res.status(400).json({ message: 'El precio debe ser positivo' });
    }

    const newProduct = new Product({ name, price });
    await newProduct.save();
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(500).json({ message: 'Error al crear producto', error: err.message });
  }
});

// PUT
router.put('/:id', async (req, res) => {
  try {
    const { name, price } = req.body;
    if (!name || name.trim() === '') {
      return res.status(400).json({ message: 'El nombre es obligatorio' });
    }
    if (price == null || price < 0) {
      return res.status(400).json({ message: 'El precio debe ser positivo' });
    }

    const updated = await Product.findByIdAndUpdate(req.params.id, { name, price }, { new: true });
    if (!updated) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json(updated);
  } catch {
    res.status(400).json({ message: 'ID inválido o datos incorrectos' });
  }
});

// PATCH
router.patch('/:id', async (req, res) => {
  try {
    const updates = {};
    if (req.body.name !== undefined) {
      if (req.body.name.trim() === '') {
        return res.status(400).json({ message: 'El nombre es obligatorio' });
      }
      updates.name = req.body.name;
    }
    if (req.body.price !== undefined) {
      if (req.body.price < 0) {
        return res.status(400).json({ message: 'El precio debe ser positivo' });
      }
      updates.price = req.body.price;
    }

    const updated = await Product.findByIdAndUpdate(req.params.id, updates, { new: true });
    if (!updated) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json(updated);
  } catch {
    res.status(400).json({ message: 'ID inválido o datos incorrectos' });
  }
});

// DELETE
router.delete('/:id', async (req, res) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Producto no encontrado' });
    res.json({ message: 'Producto eliminado' });
  } catch {
    res.status(400).json({ message: 'ID inválido' });
  }
});

export default router;
