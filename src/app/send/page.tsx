import Paper from '@mui/material/Paper';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import SendForm from './components/Form';

export default async function SendPage() {
    return (
        <Stack justifyContent={'center'} mt={4} width="100%">
            <Stack component={Paper} px={3} maxWidth={500} width="100%">
                <Typography variant="h6" textAlign={'center'}>
                    Message current user&apos;s inbox
                </Typography>
                <SendForm />
            </Stack>
        </Stack>
    );
}
