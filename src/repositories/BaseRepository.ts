import {IRepository} from "../interfaces/IRepository"

export class BaseRepository<T extends {id: string}> implements IRepository<T>{
    protected items: T[];
    constructor(initialData: T[]){
        this.items = [...initialData];
    }

    async getAll(): Promise<T[]>{
        return this.items;
    }

    async getById(id: string): Promise<T | undefined>{
        return this.items.find(item => item.id === id);
    }

    async create(item: T): Promise<T>{
        this.items.push(item);
        return item;
    } 

    async update(item: T): Promise<T>{
        const index = this.items.findIndex(i => i.id === item.id);
        if(index === -1) throw new Error("item not found");
        this.items[index] = item;

        return item;
    }

    async delete(id: string): Promise<boolean>{
        const index = this.items.findIndex(item => item.id === id);
        if(index === -1) return false;
        this.items.splice(index, 1);
        return true;
    }

    async findBy(filter: Partial<T>): Promise<T[]>{
        return [this.items[0]];
    }
}