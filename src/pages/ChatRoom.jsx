import styles from "../CSS/RoomTest.module.css";


export default function ChatRoom() {

    return (
        <main className={styles["roomContainer"]}>
            <div className={styles["roomContainer_box"]}>
                <div className={styles["main_head"]}>
                    <img
                        onClick={() => { navigate(-1); }}
                        className={styles["back_btn"]}
                        src="https://s3.us-east-1.amazonaws.com/delivery-bucket2025.08/imgfile/main_img/backbtn.png"
                    ></img>
                    <div>공구방이름 </div>
                    {store && (
                        <div className={styles["store_name"]}>&nbsp;{store.storeName}</div>
                    )}
                </div>
            </div>
        </main>
    )
}