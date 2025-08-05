import styles from './QuoteForm.module.scss';
import clsx from 'clsx';
import { useQuotes } from '@modules/quotes/hooks/useQuotes';
import familySrc from '@themes/img/family.png';

export default function QuoteForm() {

  const { forms, submitHandlers } = useQuotes();

  const form =forms.createQuoteForm;
  const submitHandler = submitHandlers.submitCreateAccount;

  return (
    <div className={styles['insurance']}>
      <div className={styles['insurance__image']}>
        <img src={familySrc} />
      </div>
      <div className={styles['insurance__form']}>
        <div className={styles['form__head']}>
       

          <div className={styles['form__head-text']}>
            <div className={styles['form__tool-text']}>Seguro Salud Flexible</div>
            <div className={styles['form__title']}>Creado para ti y tu familia</div>
          </div>
          <div className={styles['form__head--image-movil']}>
            <img src={familySrc} />
          </div>
        </div>
        <div className={styles['form__divide']}>
          <hr />
        </div>
        <div className={styles['form__description']}>Tú eliges cuánto pagar. Ingresa tus datos, cotiza y recibe nuestra asesoría. 100% online.</div>
        <div className="form">
          <div className={styles['form__data']}>
            <div className={styles['form-dni']}>
              <div className={styles['form-dni__comp']}>
                <div className={clsx(styles['input-field'], styles['input-field--dni'])}>
                    <select id="typeDocument">
                        <option value="1">DNI</option>
                    </select>
                </div>
                <div className={clsx(styles['input-field'], styles['input-field--nro'])}>
                    <input type="number"
                    name="s2"
                     required  id="nroDoc" />
                    <label id='asd'>Nro. de documento</label>
                </div>
              </div>
            </div>

            <div className={clsx(styles['form'], styles['form__data--phone'])}>
              <div className={clsx(styles['input-field'], styles['input-field-rc'])}>
                <div className={styles['form__data--phone--input']}>
                  <input type="number" id="phone" required />
                  <label>Celular</label>
                </div>
              </div>
            </div>
          </div>
          
          <div className={clsx(styles['form'], styles['form__checkbox'], styles['form__checkbox-polity-comercy'])}>
            <div className={styles['form__checkbox--input']}>
              <input type="checkbox" id="ch1"/>
              <span>Acepto lo Pol&iacute;tica de Privacidad</span>
            </div>
          </div>
          <div className={clsx(styles['form'], styles['form__checkbox'], styles['form__checkbox-polity-community'])}>
            <div className={styles['form__checkbox--input']}>
              <input type="checkbox" id="ch2"/>
              <span>Acepto lo Pol&iacute;tica de Comunicaciones Comerciales</span>
            </div>
          </div>
          <div className={styles['form_terms-conditions']}>Aplican Términos y Condiciones</div>
          <div className={styles['form_button']}>
            <button onClick={() => {
                form.setValue('nroDoc', (document.getElementById('nroDoc') as any)?.value);
                form.setValue('nroDoc', (document.getElementById('phone') as any)?.value);
                submitHandler(form.getValues());
            }}>Cotiza aquí</button>
          </div>
        </div>
      </div>
    </div>
  );
}
