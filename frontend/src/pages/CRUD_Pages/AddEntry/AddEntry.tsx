import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Page } from "../../../components/Page/Page";
import { type Stash, type StashInput, stashSchema } from "../../../schemas/stashSchema";
import styles from "../FormStyles.module.scss";

export function AddEntry() {
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<StashInput, any, Stash>({
    resolver: zodResolver(stashSchema)
  });

  return (
    <Page headerText="Add Stash Entry">
      <form className={styles.form} onSubmit={e => e.preventDefault()}>
        <fieldset>
          <legend>New Stash Entry</legend>

          <label htmlFor="stashId">
            Stash ID
          </label>

          <input
            type="number"
            id="stashId"
            name="stashId"
            min="1"
            defaultValue={1}
          />

          <label htmlFor="title">
            Title
          </label>

          <input
            type="text"
            id="title"
            name="title"
            minLength={1}
          />

          <label htmlFor="desc">
            Description
          </label>
          <input
            type="text"
            id="desc"
            name="desc"
            minLength={1}
          />

          <input type="submit" value="Submit" />
        </fieldset>
      </form>
    </Page>
  );
}
