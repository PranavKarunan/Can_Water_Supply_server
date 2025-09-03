import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Area } from '../../areas/entities/areas.entity';
import { Order } from '../../orders/entities/order.entity';
import { Address } from '../../address/entities/address.entities';

@Entity('customers') // 👈 explicit table name
export class Customer {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ unique: true })
    phone: string;

    @ManyToOne(() => Area, (area) => area.customers, { eager: true })
    area: Area;

    @OneToMany(() => Address, (address) => address.customer, { cascade: true })
    addresses: Address[];

    @OneToMany(() => Order, (order) => order.customer)
    orders: Order[];
}
