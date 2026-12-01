import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    formDatabase: {
        userName: '',
        formData: [
            {
                id: '01',
                title: 'Sample Title',
                max_price: '40.00',
                min_price: '5.00',
                currency: 'USD',
                img_url: 'https://lh3.googleusercontent.com/rd-d/ALs6j_EdGxRHfPLapm2az3YCndaI619-5ALd1Y6vFxvXKncQeS-aaFVqrBkSa0MwMDJPUaEf_ioHMP4-c9bX31MhK6d3Ww-Y7FIbt0DdwQLu0RUXOjCSJqtqb74gKkjqlQdNcJvjNL8nPGLvqANWR3SbFSD7lpuCnxMGdFdGl4DH0T5vk4cSwHDDJLiBz-IHpHDPIRysar38Spj2JMCtSnCM2SQJFTBPrrhEj_rK9-wO8tQB6_C3D_JoDHp8hR7anpfd7pTHC7U3FywbbYFqGyIeD0natm6Q-qY0H7qkkjh95ZW7S2CLBIxY9bHqhu8B1wjKNvWYW-9jp2DMcPUuEUqC9uG_qF0wifEwhTdb9-rgIEHb8gPQz1xlOvKPLSNzwB8CS1VkJTCtC85BMQwp7fB70YRmUi5rHkQV9hvmaIJNIYvRUyUdNuPztU46zay7kY3PDQ9FV6ul7vIeb4zmryoq9WeDzyk449v2TXWjWXXyXLgAVqLgimB5P2mJ0iY-hSvN7H99ZVQoYZJUQX1KE9CHAH8D23JziYJXzwmYP0iy9tvtVRx0w4TqMWTkQuZem-Q7NgAQBmOyTXCtKBSggXV4ede9VSto0o0CozHxIfVPetHaGoTaZNYsVr4fdhhu1TjXn6z7aeL4FSXq6RM9OiQiAuU9GEeFhT4iX6noCPdgcGBDhSBmuV2LOELuRf0hVAu6dUnYWJo9E7IPmuPo6CPchnyMjrXibVbW5Kpb1h15YoAJyOpxbX7TicT-Ug4MizmBNg4BYf7dgjNp6TTwIoXo74fO3QI9OIJ1IajZWVISdom6N9GgEnu2O64SujJGbR-3YHz1AXdhoI3_5IDkx6ZD0erl9FRx6r5l97kH9sUtWJngBR_PORdsL13sGq8aMlaTKInejNUD8pZSwy-pOxJqWzaV_v3qTw41CnWOcMtmqCUz2bDK7yh0Wq5LxmXas2FhscoMYdGkFjZqZFG6LIxra0T8fNkOZNyDgAwKciXrjmy_r4pnzqwoN1G0gNMN5lZAmJ-X6tLn9q9qcs8GINpzWyQNSLQ-lu1LZ3yS9ug6H4KJqdKd9jARnJ_VEsrtroD9vtyHh94E-InO7M6C19odcmT6QDR595pOJk6D4lR2RhZbOY4jTPVMUvohX-yBU5AjQuMgDWvSBDLi9AuaaxiosSaBari4W-k-LPKdO8cQ57FuASM=w1920-h911?auditContext=prefetch',
            },
            {
                id: '02',
                title: 'A Commission Form with a very long title that will overflow the container and be truncated with an ellipsis at the end.',
                max_price: '50.00',
                min_price: '10.00',
                currency: 'USD',
                img_url: 'https://images.hdqwalls.com/wallpapers/anime-girl-headphones-looking-away-4k-ls.jpg',
            },
            {
                id: '03',
                title: 'Sample Title',
                max_price: '40.00',
                min_price: '5.00',
                currency: 'USD',
                img_url: 'https://lh3.googleusercontent.com/rd-d/ALs6j_EdGxRHfPLapm2az3YCndaI619-5ALd1Y6vFxvXKncQeS-aaFVqrBkSa0MwMDJPUaEf_ioHMP4-c9bX31MhK6d3Ww-Y7FIbt0DdwQLu0RUXOjCSJqtqb74gKkjqlQdNcJvjNL8nPGLvqANWR3SbFSD7lpuCnxMGdFdGl4DH0T5vk4cSwHDDJLiBz-IHpHDPIRysar38Spj2JMCtSnCM2SQJFTBPrrhEj_rK9-wO8tQB6_C3D_JoDHp8hR7anpfd7pTHC7U3FywbbYFqGyIeD0natm6Q-qY0H7qkkjh95ZW7S2CLBIxY9bHqhu8B1wjKNvWYW-9jp2DMcPUuEUqC9uG_qF0wifEwhTdb9-rgIEHb8gPQz1xlOvKPLSNzwB8CS1VkJTCtC85BMQwp7fB70YRmUi5rHkQV9hvmaIJNIYvRUyUdNuPztU46zay7kY3PDQ9FV6ul7vIeb4zmryoq9WeDzyk449v2TXWjWXXyXLgAVqLgimB5P2mJ0iY-hSvN7H99ZVQoYZJUQX1KE9CHAH8D23JziYJXzwmYP0iy9tvtVRx0w4TqMWTkQuZem-Q7NgAQBmOyTXCtKBSggXV4ede9VSto0o0CozHxIfVPetHaGoTaZNYsVr4fdhhu1TjXn6z7aeL4FSXq6RM9OiQiAuU9GEeFhT4iX6noCPdgcGBDhSBmuV2LOELuRf0hVAu6dUnYWJo9E7IPmuPo6CPchnyMjrXibVbW5Kpb1h15YoAJyOpxbX7TicT-Ug4MizmBNg4BYf7dgjNp6TTwIoXo74fO3QI9OIJ1IajZWVISdom6N9GgEnu2O64SujJGbR-3YHz1AXdhoI3_5IDkx6ZD0erl9FRx6r5l97kH9sUtWJngBR_PORdsL13sGq8aMlaTKInejNUD8pZSwy-pOxJqWzaV_v3qTw41CnWOcMtmqCUz2bDK7yh0Wq5LxmXas2FhscoMYdGkFjZqZFG6LIxra0T8fNkOZNyDgAwKciXrjmy_r4pnzqwoN1G0gNMN5lZAmJ-X6tLn9q9qcs8GINpzWyQNSLQ-lu1LZ3yS9ug6H4KJqdKd9jARnJ_VEsrtroD9vtyHh94E-InO7M6C19odcmT6QDR595pOJk6D4lR2RhZbOY4jTPVMUvohX-yBU5AjQuMgDWvSBDLi9AuaaxiosSaBari4W-k-LPKdO8cQ57FuASM=w1920-h911?auditContext=prefetch',
            },
            {
                id: '04',
                title: 'Sample Title',
                max_price: '40.00',
                min_price: '5.00',
                currency: 'USD',
                img_url: 'https://images.hdqwalls.com/wallpapers/anime-girl-headphones-looking-away-4k-ls.jpg',
            },
            {
                id: '05',
                title: 'Sample Title',
                max_price: '40.00',
                min_price: '5.00',
                currency: 'USD',
                img_url: 'https://lh3.googleusercontent.com/rd-d/ALs6j_EdGxRHfPLapm2az3YCndaI619-5ALd1Y6vFxvXKncQeS-aaFVqrBkSa0MwMDJPUaEf_ioHMP4-c9bX31MhK6d3Ww-Y7FIbt0DdwQLu0RUXOjCSJqtqb74gKkjqlQdNcJvjNL8nPGLvqANWR3SbFSD7lpuCnxMGdFdGl4DH0T5vk4cSwHDDJLiBz-IHpHDPIRysar38Spj2JMCtSnCM2SQJFTBPrrhEj_rK9-wO8tQB6_C3D_JoDHp8hR7anpfd7pTHC7U3FywbbYFqGyIeD0natm6Q-qY0H7qkkjh95ZW7S2CLBIxY9bHqhu8B1wjKNvWYW-9jp2DMcPUuEUqC9uG_qF0wifEwhTdb9-rgIEHb8gPQz1xlOvKPLSNzwB8CS1VkJTCtC85BMQwp7fB70YRmUi5rHkQV9hvmaIJNIYvRUyUdNuPztU46zay7kY3PDQ9FV6ul7vIeb4zmryoq9WeDzyk449v2TXWjWXXyXLgAVqLgimB5P2mJ0iY-hSvN7H99ZVQoYZJUQX1KE9CHAH8D23JziYJXzwmYP0iy9tvtVRx0w4TqMWTkQuZem-Q7NgAQBmOyTXCtKBSggXV4ede9VSto0o0CozHxIfVPetHaGoTaZNYsVr4fdhhu1TjXn6z7aeL4FSXq6RM9OiQiAuU9GEeFhT4iX6noCPdgcGBDhSBmuV2LOELuRf0hVAu6dUnYWJo9E7IPmuPo6CPchnyMjrXibVbW5Kpb1h15YoAJyOpxbX7TicT-Ug4MizmBNg4BYf7dgjNp6TTwIoXo74fO3QI9OIJ1IajZWVISdom6N9GgEnu2O64SujJGbR-3YHz1AXdhoI3_5IDkx6ZD0erl9FRx6r5l97kH9sUtWJngBR_PORdsL13sGq8aMlaTKInejNUD8pZSwy-pOxJqWzaV_v3qTw41CnWOcMtmqCUz2bDK7yh0Wq5LxmXas2FhscoMYdGkFjZqZFG6LIxra0T8fNkOZNyDgAwKciXrjmy_r4pnzqwoN1G0gNMN5lZAmJ-X6tLn9q9qcs8GINpzWyQNSLQ-lu1LZ3yS9ug6H4KJqdKd9jARnJ_VEsrtroD9vtyHh94E-InO7M6C19odcmT6QDR595pOJk6D4lR2RhZbOY4jTPVMUvohX-yBU5AjQuMgDWvSBDLi9AuaaxiosSaBari4W-k-LPKdO8cQ57FuASM=w1920-h911?auditContext=prefetch',
            },
            {
                id: '06',
                title: 'Sample Title',
                max_price: '40.00',
                min_price: '5.00',
                currency: 'USD',
                img_url: 'https://images.hdqwalls.com/wallpapers/anime-girl-headphones-looking-away-4k-ls.jpg',
            },
        ],
    },
};

const formSlice = createSlice({
    name: 'formDatabase',
    initialState,
    reducers: {
        updateForm: (state, action) => {
            // code here to update the form data based on the action payload
        },
        addForm: (state, action) => {
            // code here to add a new form to the state
        }
    }
});

export const { updateForm, addForm } = formSlice.actions;
export default formSlice.reducer;