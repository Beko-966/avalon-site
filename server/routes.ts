import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.services.list.path, async (req, res) => {
    const services = await storage.getServices();
    res.json(services);
  });

  app.get(api.projects.list.path, async (req, res) => {
    const projects = await storage.getProjects();
    res.json(projects);
  });

  app.get(api.projects.get.path, async (req, res) => {
    const project = await storage.getProject(Number(req.params.id));
    if (!project) {
      return res.status(404).json({ message: 'Project not found' });
    }
    res.json(project);
  });

  app.post(api.messages.create.path, async (req, res) => {
    try {
      const input = api.messages.create.input.parse(req.body);
      const message = await storage.createMessage(input);
      res.status(201).json(message);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  app.post(api.consultations.create.path, async (req, res) => {
    try {
      const input = api.consultations.create.input.parse(req.body);
      const consultation = await storage.createConsultation(input);
      res.status(201).json(consultation);
    } catch (err) {
      if (err instanceof z.ZodError) {
        return res.status(400).json({
          message: err.errors[0].message,
          field: err.errors[0].path.join('.'),
        });
      }
      throw err;
    }
  });

  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingServices = await storage.getServices();
  if (existingServices.length === 0) {
    await storage.createService({
      title: "بناء الاستراتيجيات",
      description: "نطور لك استراتيجيات تسويقية قوية تخلي شغلك ينمو ويحقق أهدافك.",
      icon: "strategy"
    });
    await storage.createService({
      title: "صناعة المحتوى",
      description: "نصنع لك محتوى إبداعي يوصل رسالتك لجمهورك ويقوي براندك.",
      icon: "creative"
    });
    await storage.createService({
      title: "التسويق الرقمي",
      description: "حلول تسويقية رقمية متكاملة تزيد وصولك وتفاعلك ومبيعاتك.",
      icon: "marketing"
    });
    await storage.createService({
      title: "الهوية البصرية",
      description: "نصمم لك هوية بصرية مميزة تعكس قيم شركتك وتخلي الناس يتذكرونك.",
      icon: "digital"
    });
  }

  const existingProjects = await storage.getProjects();
  if (existingProjects.length === 0) {
    await storage.createProject({
      title: "إطلاق هوية نيوم",
      client: "نيوم",
      description: "اشتغلنا على حملة إطلاق الهوية البصرية الجديدة لمشروع نيوم المستقبلي.",
      category: "Branding",
      imageUrl: "https://images.unsplash.com/photo-1550537687-c91352701262?auto=format&fit=crop&q=80&w=2072",
      isFeatured: true
    });
    await storage.createProject({
      title: "حملة اليوم الوطني",
      client: "وزارة الثقافة",
      description: "سوينا تغطية وحملة إعلامية كاملة لاحتفالات اليوم الوطني السعودي.",
      category: "Marketing",
      imageUrl: "https://images.unsplash.com/photo-1518640467707-6811f4a6ab73?auto=format&fit=crop&q=80&w=2080",
      isFeatured: true
    });
    await storage.createProject({
      title: "تطبيق موسم الرياض",
      client: "هيئة الترفيه",
      description: "صممنا وطورنا واجهة المستخدم لتطبيق موسم الرياض الرسمي.",
      category: "Digital",
      imageUrl: "https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=1974",
      isFeatured: true
    });
  }
}
