import { Customer } from "../../customers/entities/customer.entity";
import { DeliveryPartner } from "../../delivery-partners/enitities/delivery-partners.entity";
import { Payment } from "../../payments/entities/payments.entity";
import { Column, Entity, ManyToOne, OneToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity()
export class Order {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    product: string;  // e.g., "Can Water 20L"

    @Column()
    quantity: number;

    @Column({ default: 'pending' })
    status: string;   // pending, delivered, cancelled

    @ManyToOne(() => Customer, (customer) => customer.orders, { onDelete: 'CASCADE' })
    customer: Customer;

    @ManyToOne(() => DeliveryPartner, (partner) => partner.orders, { onDelete: 'SET NULL' })
    deliveryPartner: DeliveryPartner;

    @OneToOne(() => Payment, (payment) => payment.order)
    payment: Payment;
}
