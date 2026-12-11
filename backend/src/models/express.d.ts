//This archive, document, code, whatever it is; is useful for the auth middlewares
//Srry, i wanted to run ts in my computer ;)
import { Request } from 'express';
import { IUser } from './User';

declare global {
  namespace Express {
    interface Request {
      user: IUser
    }
  }
}

export {};