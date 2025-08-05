import type { IGenericList } from "@shared/utils/http-constant";

export interface IPlan {
    name: string;
    price: number;
    description: string[];
    age: number;
}

export type IPlanResponse = IGenericList<IPlan>;
