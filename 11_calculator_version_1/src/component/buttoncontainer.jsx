import styles from './buttoncontainer.module.css'

const ButtonContainer = () => {

  const buttons = ['C', '1', '2', '+' , '3','4' , '-','5', '6', '*', '7', '8', '/', '9', '0', '=', '.'];
  return (
    <div className={styles.buttons}>
      {buttons.map((buttonname ) => (
        <button key={buttonname} className={styles.button}>
          {buttonname}
        </button>
      ))}

    </div>
  );
};

export default ButtonContainer;