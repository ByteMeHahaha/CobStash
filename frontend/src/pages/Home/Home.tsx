import { useEffect, useState } from "react";
import { Page } from "../../components/Page/Page";
import { ApiHandler, type StashEntry } from "../../services/ApiHandler";

export function Home() {
  const [entry, setEntry] = useState<StashEntry | null>(null);

  useEffect(() => {
    (async function fetchEntry() {
      try {
        const result = await ApiHandler.read(1);

        setEntry(result);
      } catch (error) {
        console.error("Failed to fetch stash entry:", error);

        setEntry({
          resCode: "ERR",
          error: error instanceof Error ? error.message : String(error)
        });
      }
    })();
  }, []);

  return (
    <Page headerText="Welcome to CobStash">
      {entry && (
        <div>
          <p>Response Code: {entry.resCode}</p>

          {entry.resCode === "OK" ? (
            <>
              <p>ID: {entry.id}</p>
              <p>Title: {entry.title}</p>
              <p>Description: {entry.desc}</p>
            </>
          ) : (
            <p>Error message: {entry.error}</p>
          )}
        </div>
      )}
    </Page>
  );
}
