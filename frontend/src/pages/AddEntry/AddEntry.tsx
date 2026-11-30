import { Page } from "../../components/Page/Page";
import styles from "./AddEntry.module.scss";

export function AddEntry() {
  return (
    <Page headerText="Add Stash Entry">
      <form className={styles.form} onSubmit={e => e.preventDefault()}>

      </form>
    </Page>
  );
}
