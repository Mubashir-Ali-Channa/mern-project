const CartItem = ({ item, onQty, onRemove }) => {
  return (
    <div className="card flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-4">
        <img
          src={item.image || "https://via.placeholder.com/120x120"}
          alt={item.name}
          className="h-16 w-16 rounded-lg object-cover"
        />
        <div>
          <h4 className="font-semibold">{item.name}</h4>
          <p className="text-sm text-slate-500 dark:text-slate-400">${item.price.toFixed(2)}</p>
          {(item.selectedSize || item.selectedColor) && (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {item.selectedSize && `Size: ${item.selectedSize}`}{" "}
              {item.selectedColor && `Color: ${item.selectedColor}`}
            </p>
          )}
        </div>
      </div>
      <div className="flex items-center gap-2">
        <input
          className="input w-24"
          type="number"
          min={1}
          max={item.countInStock}
          value={item.quantity}
          onChange={(e) => onQty(item.cartKey, Number(e.target.value))}
        />
        <button className="rounded-xl bg-red-500 px-4 py-2 text-white" onClick={() => onRemove(item.cartKey)}>
          Remove
        </button>
      </div>
    </div>
  );
};

export default CartItem;
