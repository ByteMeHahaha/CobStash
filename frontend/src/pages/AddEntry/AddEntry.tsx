import { Page } from "../../components/Page/Page";
import styles from "./AddEntry.module.scss";

export function AddEntry() {
  return (
    <Page headerText="Add Stash Entry">
      <form className={styles.form} onSubmit={e => e.preventDefault()}>
        <fieldset>
          <legend>New Stash Entry</legend>

          <label htmlFor="stash-id">
            Stash ID
          </label>

          <input
            type="number"
            id="stash-id"
            name="stash-id"
            min="1"
            defaultValue={1}
          />

          <input type="submit" value="Submit" />
        </fieldset>
      </form>
    </Page>
  );
}
