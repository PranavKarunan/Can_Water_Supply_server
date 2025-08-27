import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, OneToMany } from 'typeorm';
import { Area } from '../areas/areas.entity';
import { Order } from '../orders/order.entity';

@Entity()
export class DeliveryPartner {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ unique: true })
    phone: string;

    @ManyToOne(() => Area, (area) => area.deliveryPartners)
    area: Area;

    @OneToMany(() => Order, (order) => order.deliveryPartner)
    orders: Order[];
}
