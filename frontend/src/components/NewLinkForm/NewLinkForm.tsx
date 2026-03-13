import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import {type FormEvent, useState} from "react";

interface Props {
  onSendUrl: (originalUrl: String) => Promise<void>;
}

const NewLinkForm:React.FC<Props> = ({onSendUrl}) => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);

  const changeUrl = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUrl(e.target.value);
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    try {
      if(url.trim().length  === 0) return;

      await onSendUrl(url);
      setUrl("")
    } catch {
      setLoading(false);
    } finally {
      setLoading(false);
    }
  }

  return (
    <Box sx={{margin: '20px auto'}}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: "space-between",
          mb: 3
        }}
      >
        <Typography
          variant="h4"
          sx={{textAlign: 'center'}}
        >
          New message
        </Typography>
      </Box>

      <form
        onSubmit={onSubmit}
      >
        <Grid
          container
          direction="column"
          spacing={2}
        >
          <Grid>
            <TextField
              id="url"
              label="Url"
              value={url}
              onChange={changeUrl}
            />
          </Grid>

          <Grid>
            <Button
              disabled={loading}
              loading={loading}
              loadingPosition="end"
              type="submit"
              color="primary"
              variant="contained"
            >Create</Button>
          </Grid>
        </Grid>
      </form>
    </Box>
  );
};

export default NewLinkForm;