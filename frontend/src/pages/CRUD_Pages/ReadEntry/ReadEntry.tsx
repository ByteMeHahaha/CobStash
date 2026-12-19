import { Page } from "../../../components/Page/Page";
import formStyles from "../FormStyles.module.scss";

export function ReadEntry() {
  return (
    <Page headerText="Read Stash Entry">
      <form className={formStyles.form} onSubmit={e => e.preventDefault()}>
        <fieldset>
          <legend>Read Entry</legend>
          <input type="submit" value="Submit" />
        </fieldset>

        <hr />

        <fieldset>
          <legend>Stash Data</legend>
        </fieldset>
      </form>
    </Page>
  );
}
