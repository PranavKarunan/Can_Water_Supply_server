import { Customer } from "../customers/customer.entity";
import { DeliveryPartner } from "../delivery-partners/delivery-partners.entity";
import { Payment } from "../payments/payments.entity";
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

    @ManyToOne(() => Customer, (customer) => customer.orders)
    customer: Customer;

    @ManyToOne(() => DeliveryPartner, (partner) => partner.orders)
    deliveryPartner: DeliveryPartner;

    @OneToOne(() => Payment, (payment) => payment.order)
    payment: Payment;
}
