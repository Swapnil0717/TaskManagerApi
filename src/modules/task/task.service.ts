import prisma from "../../config/db";

export const createTask = async (
  userId: string,
  data: any
) => {
  return prisma.task.create({
    data: {
      title: data.title,
      description: data.description,
      dueDate: data.dueDate ? new Date(data.dueDate) : null,
      category: data.category,
      userId,
    },
  });
};

export const getTasks = async (userId: string, query: any) => {
  const {
    page = 1,
    limit = 10,
    status,
    search,
    category,
  } = query;

  const where: any = { userId };

  if (status) {
    where.status = status;
  }

  if (category) {
    where.category = category;
  }

  if (search) {
    where.title = {
      contains: search,
    };
  }

  const tasks = await prisma.task.findMany({
    where,
    skip: (Number(page) - 1) * Number(limit),
    take: Number(limit),
    orderBy: { createdAt: "desc" },
  });

  const total = await prisma.task.count({ where });

  return {
    total,
    page: Number(page),
    limit: Number(limit),
    tasks,
  };
};

export const updateTask = async (
  userId: string,
  taskId: string,
  data: any
) => {
  const task = await prisma.task.findUnique({
    where: { id: taskId },
  });

  if (!task || task.userId !== userId) {
    throw new Error("Task not found or unauthorized");
  }

  if (task.status === "COMPLETED" && data.status === "COMPLETED") {
    throw new Error("Task already completed");
  }

  return prisma.task.update({
    where: { id: taskId },
    data: {
      ...data,
      dueDate: data.dueDate ? new Date(data.dueDate) : undefined,
    },
  });
};

export const deleteTask = async (
  userId: string,
  taskId: string
) => {
  const task = await prisma.task.findUnique({
    where: { id: taskId },
  });

  if (!task || task.userId !== userId) {
    throw new Error("Task not found or unauthorized");
  }

  await prisma.task.delete({
    where: { id: taskId },
  });

  return { message: "Task deleted successfully" };
};