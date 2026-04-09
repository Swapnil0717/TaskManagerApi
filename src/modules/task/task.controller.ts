import { Response } from "express";
import { AuthRequest } from "../auth/auth.types";
import * as service from "./task.service";


export const createTask = async (req: AuthRequest, res: Response) => {
  const task = await service.createTask(req.user!.userId, req.body);
  res.json(task);
};

export const getTasks = async (req: AuthRequest, res: Response) => {
  const data = await service.getTasks(req.user!.userId, req.query);
  res.json(data);
};

export const updateTask = async (req: AuthRequest, res: Response) => {
  const task = await service.updateTask(
    req.user!.userId,
    req.params.id,
    req.body
  );
  res.json(task);
};

export const deleteTask = async (req: AuthRequest, res: Response) => {
  const data = await service.deleteTask(
    req.user!.userId,
    req.params.id
  );
  res.json(data);
};