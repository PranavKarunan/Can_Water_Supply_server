import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Area } from '../areas/areas.entity';
import { Order } from '../orders/order.entity';

@Entity()
export class Customer {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ unique: true })
    phone: string;

    @Column()
    address: string;

    @ManyToOne(() => Area, (area) => area.customers)
    area: Area;

    @OneToMany(() => Order, (order) => order.customer)
    orders: Order[];
}
