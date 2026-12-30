import styles from './item.module.css';

const Item = () => {
  return (
    <div className={styles.item}>
      <button className="btn btn-primary mt-3">Click Me</button>
    </div>
  );
}

export default Item;