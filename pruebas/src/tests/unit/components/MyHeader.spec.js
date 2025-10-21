import { mount } from '@vue/test-utils'
import MyHeader from '../../../components/MyHeader.vue'

describe('MyHeader', () => {
    it('renderizar correctamente el titulo recibido por props', () => {
        const wrapper = mount(MyHeader, {
            props: {
                title: 'Bienvenidos a mi app',
                color: 'yellow'
            }
        })
        expect(wrapper.get('h1').text()).toBe('Bienvenidos a mi app')
    })
    it('aplicar el color de fondo recibido por props', () => {
        const wrapper = mount(MyHeader, {
            props: {
                title: 'Bienvenidos a mi app',
                color: 'yellow'
            }
        })
        expect(wrapper.get('header').attributes('style')).toBe('background-color: yellow;')
    })
    it('validar color por defecto si no recibe el props', () => {
        const wrapper = mount(MyHeader, {
            props: {
                title: 'Bienvenidos a mi app',
                color: 'yellow'
            }
        })
        expect(wrapper.get('header').attributes('style')).toBe('background-color: black;')
    })
})
