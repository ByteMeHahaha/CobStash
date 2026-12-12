import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { Page } from "../../../components/Page/Page";
import { type Stash, type StashInput, stashSchema } from "../../../schemas/stashSchema";
import styles from "../FormStyles.module.scss";

export function AddEntry() {
  // React Hook Form handler
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<StashInput, any, Stash>({
    // Allows Zod to be used with React Hook Form
    resolver: zodResolver(stashSchema)
  });

  const submitHandler = (data: Stash) => {
    // Temporary code
    window.alert(`OK|${data.stashId}`);
  };

  return (
    <Page headerText="Add Stash Entry">
      <form className={styles.form} onSubmit={handleSubmit(submitHandler)}>
        <fieldset>
          <legend>New Stash Entry</legend>

          <label htmlFor="stashId">
            {/* Description label and a validity indicator */}
            Stash ID{errors.stashId && <span className={styles.errorLabel}>*</span>}
          </label>

          <input
            type="number"
            {...register("stashId", {
              // Stash ID validation rules
              required: true,
              min: 1,
              valueAsNumber: true
            })}
          />

          {errors.stashId && (
            // Stash ID validation message
            <span className={styles.errorMsg}>
              Error: {errors.stashId.message}
            </span>
          )}

          <label htmlFor="title">
            {/* Title label and a validity indicator */}
            Title{errors.title && <span className={styles.errorLabel}>*</span>}
          </label>

          <input
            type="text"
            {...register("title", {
              required: true,
              minLength: 1,
              maxLength: 20
            })}
          />

          {errors.title && (
            <span className={styles.errorMsg}>{errors.title.message}</span>
          )}

          <label htmlFor="desc">
            {/* Description label and a validity indicator */}
            Description{errors.desc && <span className={styles.errorLabel}>*</span>}
          </label>

          <input
            type="text"
            {...register("desc", {
              // Description validation rules
              required: true,
              minLength: 1,
              maxLength: 100
            })}
          />

          {/* Description validation message */}
          {errors.desc && (
            <span className={styles.errorMsg}>{errors.desc.message}</span>
          )}
        </fieldset>

        {/* Submit button */}
        <input type="submit" value="Submit" />
      </form>
    </Page>
  );
}
