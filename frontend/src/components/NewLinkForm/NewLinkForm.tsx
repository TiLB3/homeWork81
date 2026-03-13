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
    <Box sx={{margin: '100px auto 40px auto'}}>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: "center",
          mb: 3
        }}
      >
        <Typography
          variant="h2"
          sx={{textAlign: 'center',mb: 4}}
        >
          Shorten your link!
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
              sx={{width:'100%', mb: 5}}
              id="url"
              label="Url"
              value={url}
              onChange={changeUrl}
            />
          </Grid>

          <Grid sx={{mx: "auto"}}>
            <Button
              sx={{padding: "15px 40px"}}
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