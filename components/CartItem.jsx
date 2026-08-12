"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import { getCategory } from "@/data/products";
import { formatRupiah } from "@/utils/format";
import Icon from "./icons";
import QuantityStepper from "./QuantityStepper";

export default function CartItem({ item, product }) {
  const { updateQty, removeItem } = useCart();
  if (!product) return null;

  return (
    <div className="cart-card">
      <Link href={`/product/${product.id}`} className="cart-card__img">
        <Image src={product.image} alt={product.name} fill sizes="100px" />
      </Link>

      <div className="cart-card__body">
        <span className="cart-card__cat">{getCategory(product.category)?.name}</span>
        <Link href={`/product/${product.id}`} className="cart-card__name">
          {product.name}
        </Link>
        <span className="cart-card__price">
          {formatRupiah(product.price)} / item
        </span>

        <div className="cart-card__controls">
          <QuantityStepper
            size="sm"
            value={item.qty}
            onChange={(qty) => updateQty(product.id, qty)}
          />
          <button
            className="cart-card__remove"
            onClick={() => removeItem(product.id, product.name)}
          >
            <Icon name="trash" size={15} />
            Hapus
          </button>
          <span className="cart-card__line">
            {formatRupiah(product.price * item.qty)}
          </span>
        </div>
      </div>
    </div>
  );
}
