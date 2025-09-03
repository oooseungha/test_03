import { configureStore, createSlice } from "@reduxjs/toolkit";

const user = createSlice({
  name: 'user',
  initialState: {name: '홍길동'},
  reducers: {
    changeName(state) {
      state.name = state.name
    },
  },
});
export const { changeName } = user.actions; // user_slice

const cart = createSlice({
  name: 'cart',
  initialState: [],
  reducers: {
    addItem(state, action) {
      const index = state.findIndex((findId) => findId.id === action.payload.id)
      // action.payload.id 내가 지금 누른 것의 아이디, 일치하면 그 인덱스를 받아서
      if(index > -1) {
        state[index].count++;
      } else { 
        state.push(action.payload);
        // 맨 밑에 추가되게 push
      }
    }, // addItem
    deleteItem(state,action) {
      const index = state.findIndex((findId) => findId.id === action.payload);
      // 그냥 그 줄을 삭제하면 되기 때문에 id 안 들어가도 됨
      state.splice(index, 1);
    },
    addCount(state,action) {
      const index = state.findIndex((findId) => findId.id === action.payload);
      state[index].count++;
    },
    subCount(state,action) {
      const index = state.findIndex((findId) => findId.id === action.payload);
      state[index].count--;
    },


  }, // reducers
});
export const { addItem, deleteItem, addCount, subCount } = cart.actions; // cart_slice


// @@@@ store @@@@
export default configureStore({
  reducer: {
    user: user.reducer,
    cart: cart.reducer,
  },
});

