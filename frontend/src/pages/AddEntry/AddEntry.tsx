import { Page } from "../../components/Page/Page";
import styles from "./AddEntry.module.scss";

export function AddEntry() {
  return (
    <Page headerText="Add Stash Entry">
      <form className={styles.form} onSubmit={e => e.preventDefault()}>
        <fieldset>
          <legend>New Stash Entry</legend>

          <input type="text" />
          <textarea />

          <input type="submit" value="Submit" />
        </fieldset>
      </form>
    </Page>
  );
}
