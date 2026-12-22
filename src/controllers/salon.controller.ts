import type { Request, Response } from 'express';
import { prisma } from '../config/prisma.js';
import { Prisma } from '@prisma/client';
import type { AuthRequest } from '../middlewares/auth.middleware.js';
import { uploadToCloudinary } from '../middlewares/upload.js';

export const getProcedures = async (req: Request, res: Response) => {
  try {
    const procedures = await prisma.procedure.findMany();
    res.json(procedures);
  } catch (error) {
    console.error('Помилка бази даних: ', error);
    res.status(500).json({ error: 'Не вдалося завантажити процедури.' });
  }
};

export const createProcedure = async (req: AuthRequest, res: Response) => {
  try {
    const { category, description, duration, price, title } = req.body;
    if (!req.file) {
      res.status(400).json({ error: 'Додайте зображення процедури' });
      return;
    }
    const finalImgUrl = await uploadToCloudinary(req.file.buffer, 'beauty-zone/procedures');
    const newProcedure = await prisma.procedure.create({
      data: {
        category,
        description,
        duration,
        imgUrl: finalImgUrl,
        price: Number(price),
        title,
      },
    });
    res.status(201).json(newProcedure);
  } catch (error) {
    res.status(500).json({ error: 'Не вдалося створити процедуру' });
  }
};

export const getSpecialists = async (req: Request, res: Response) => {
  try {
    const specialists = await prisma.specialist.findMany();
    res.json(specialists);
  } catch (error) {
    console.error('Помилка бази даних: ', error);
    res.status(500).json({ error: 'Не вдалося завантажити спеціалістів.' });
  }
};

export const createSpecialist = async (req: AuthRequest, res: Response) => {
  try {
    const { description, experience, name, specialty, surname } = req.body;
    if (!req.file) {
      res.status(400).json({ error: 'Додайте зображення спеціаліста' });
      return;
    }
    const finalImgUrl = await uploadToCloudinary(req.file.buffer, 'beauty-zone/specialists');
    const newSpecialist = await prisma.specialist.create({
      data: {
        description,
        imgUrl: finalImgUrl,
        experience,
        name,
        specialty,
        surname,
      },
    });
    res.status(201).json(newSpecialist);
  } catch (error) {
    res.status(500).json({ error: 'Не вдалося додати фахівця' });
  }
};

export const getCertificates = async (req: Request, res: Response) => {
  try {
    const certificates = await prisma.certificate.findMany();
    res.json(certificates);
  } catch (error) {
    console.error('Помилка бази даних: ', error);
    res.status(500).json({ error: 'Не вдалося завантажити сертифікати.' });
  }
};

export const deleteSpecialist = async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Некоректний ідентифікатор фахівця' });
      return;
    }

    await prisma.specialist.delete({
      where: { id },
    });

    res.status(200).json({ message: 'Фахівця успішно видалено' });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        res.status(404).json({ error: 'Фахівця не знайдено' });
        return;
      }
      if (error.code === 'P2003') {
        res.status(409).json({
          error: 'Неможливо видалити фахівця, оскільки до нього прив’язані записи клієнтів',
        });
        return;
      }
    }
    console.error(error);
    res.status(500).json({ error: 'Не вдалося видалити фахівця' });
  }
};

export const deleteProcedure = async (req: AuthRequest, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Некоректний ідентифікатор процедури' });
      return;
    }

    await prisma.procedure.delete({
      where: { id },
    });

    res.status(200).json({ message: 'Процедуру успішно видалено' });
  } catch (error) {
    if (error instanceof Prisma.PrismaClientKnownRequestError) {
      if (error.code === 'P2025') {
        res.status(404).json({ error: 'Процедуру не знайдено' });
        return;
      }
      if (error.code === 'P2003') {
        res.status(409).json({
          error: 'Неможливо видалити процедуру, оскільки до неї прив’язані записи клієнтів',
        });
        return;
      }
    }
    console.error(error);
    res.status(500).json({ error: 'Не вдалося видалити процедуру' });
  }
};
