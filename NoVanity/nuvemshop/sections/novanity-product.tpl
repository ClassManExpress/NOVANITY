<section
  id="novanity-product-{{ section.id }}"
  class="section section-novanity-product"
  data-section-id="{{ section.id }}"
  data-product-id="{{ product.id }}"
>
  <div class="nv-product">
    <div class="nv-product__gallery">
      {% for image in product.images %}
        <figure class="nv-product__image">
          <img
            src="{{ image | product_image_url('large') }}"
            alt="{{ product.name }}"
            {% if loop.first %}fetchpriority="high"{% else %}loading="lazy"{% endif %}
          />
        </figure>
      {% endfor %}
    </div>

    <div class="nv-product__info">
      {% if section.settings.show_sku and product.sku %}
        <p class="nv-product__sku">REF. {{ product.sku }}</p>
      {% endif %}

      <h1 class="nv-product__title" data-store="product-name-{{ product.id }}">
        {{ product.name }}
      </h1>

      {% if product.display_price %}
        <div class="nv-product__prices">
          {% if product.compare_at_price %}
            <s class="nv-product__compare-price">{{ product.compare_at_price | money }}</s>
          {% endif %}
          <span class="nv-product__price js-price-display" data-store="product-price-{{ product.id }}">
            {{ product.price | money }}
          </span>
        </div>
      {% endif %}

      {% if section.settings.show_description and product.description %}
        <div class="nv-product__description">
          {{ product.description | raw }}
        </div>
      {% endif %}

      <form class="nv-product__form js-product-form" data-store="product-form-{{ product.id }}">
        {% for variation in product.variations %}
          <div class="nv-product__field">
            <label for="nv-product-{{ section.id }}-variation-{{ variation.id }}">
              {{ variation.name }}
            </label>
            <select
              id="nv-product-{{ section.id }}-variation-{{ variation.id }}"
              name="variation[{{ variation.id }}]"
              class="js-variation-option js-refresh-installment-data"
              required
            >
              <option value="">Selecione {{ variation.name | lower }}</option>
              {% for option in variation.options %}
                <option
                  value="{{ option.id }}"
                  {% if product.default_options[variation.id] == option.id %}selected="selected"{% endif %}
                >
                  {{ option.name }}
                </option>
              {% endfor %}
            </select>
          </div>
        {% endfor %}

        <div class="nv-product__field">
          <label for="nv-product-{{ section.id }}-quantity">Quantidade</label>
          <input
            id="nv-product-{{ section.id }}-quantity"
            type="number"
            name="quantity"
            min="1"
            step="1"
            value="1"
            inputmode="numeric"
            data-store="product-quantity"
          />
        </div>

        {% if product.display_price %}
          <button
            class="nv-product__button js-addtocart"
            type="submit"
            data-store="product-buy-button"
            data-component="product.add-to-cart"
          >
            Adicionar ao carrinho
          </button>
        {% else %}
          <p class="nv-product__unavailable">Este produto não está disponível para compra.</p>
        {% endif %}
      </form>

      {% if product.stock_control %}
        <p class="nv-product__stock">{{ product.stock }} unidades disponíveis</p>
      {% endif %}
    </div>
  </div>
</section>

<style>
  #novanity-product-{{ section.id }} .nv-product {
    display: grid;
    grid-template-columns: minmax(0, 1.08fr) minmax(300px, 0.92fr);
    gap: clamp(28px, 6vw, 76px);
    width: min(1120px, calc(100% - 48px));
    margin-inline: auto;
    padding-block: clamp(40px, 7vw, 88px);
  }

  #novanity-product-{{ section.id }} .nv-product__gallery {
    display: grid;
    align-content: start;
    gap: 12px;
    min-width: 0;
  }

  #novanity-product-{{ section.id }} .nv-product__image {
    overflow: hidden;
    margin: 0;
    background: #161714;
  }

  #novanity-product-{{ section.id }} .nv-product__image img {
    display: block;
    width: 100%;
    height: auto;
    aspect-ratio: 0.94 / 1;
    object-fit: cover;
  }

  #novanity-product-{{ section.id }} .nv-product__info {
    min-width: 0;
  }

  #novanity-product-{{ section.id }} .nv-product__sku {
    margin: 0 0 12px;
    opacity: 0.65;
    font-family: var(--font-family-mono, monospace);
    font-size: 0.75rem;
    letter-spacing: 0.08em;
  }

  #novanity-product-{{ section.id }} .nv-product__title {
    margin: 0;
    font-family: var(--font-family-headings, inherit);
    font-size: clamp(2.5rem, 5vw, 4.5rem);
    line-height: 0.98;
  }

  #novanity-product-{{ section.id }} .nv-product__prices {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    gap: 12px;
    margin-top: 20px;
  }

  #novanity-product-{{ section.id }} .nv-product__price {
    font-size: 1.4rem;
    font-weight: 600;
  }

  #novanity-product-{{ section.id }} .nv-product__compare-price {
    opacity: 0.58;
  }

  #novanity-product-{{ section.id }} .nv-product__description {
    margin-top: 24px;
    line-height: 1.75;
  }

  #novanity-product-{{ section.id }} .nv-product__form {
    display: grid;
    gap: 16px;
    margin-top: 28px;
  }

  #novanity-product-{{ section.id }} .nv-product__field {
    display: grid;
    gap: 7px;
  }

  #novanity-product-{{ section.id }} .nv-product__field label {
    font-size: 0.85rem;
    font-weight: 600;
  }

  #novanity-product-{{ section.id }} .nv-product__field select,
  #novanity-product-{{ section.id }} .nv-product__field input {
    box-sizing: border-box;
    width: 100%;
    min-height: 48px;
    padding: 10px 12px;
    border: 1px solid currentColor;
    border-radius: 0;
    color: inherit;
    background: transparent;
    font: inherit;
  }

  #novanity-product-{{ section.id }} .nv-product__button {
    min-height: 52px;
    padding: 12px 18px;
    border: 0;
    color: #fff;
    background: var(--primary-color, #4b5d3a);
    font: inherit;
    font-weight: 600;
    cursor: pointer;
  }

  #novanity-product-{{ section.id }} .nv-product__button:hover {
    filter: brightness(1.1);
  }

  #novanity-product-{{ section.id }} .nv-product__stock,
  #novanity-product-{{ section.id }} .nv-product__unavailable {
    margin-top: 16px;
    font-size: 0.85rem;
  }

  @media (max-width: 767px) {
    #novanity-product-{{ section.id }} .nv-product {
      grid-template-columns: minmax(0, 1fr);
      gap: 28px;
      width: calc(100% - 36px);
      padding-block: 28px 56px;
    }

    #novanity-product-{{ section.id }} .nv-product__gallery {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    #novanity-product-{{ section.id }} .nv-product__image:first-child {
      grid-column: 1 / -1;
    }

    #novanity-product-{{ section.id }} .nv-product__title {
      font-size: clamp(2.5rem, 11vw, 3.75rem);
    }
  }
</style>

{% schema %}
{
  "name": "Novanity — Produto",
  "enabled_on": {
    "page_templates": ["product"]
  },
  "settings": [
    {
      "type": "setting",
      "setting_type": "toggle",
      "id": "show_sku",
      "label": "Mostrar referência",
      "default": true
    },
    {
      "type": "setting",
      "setting_type": "toggle",
      "id": "show_description",
      "label": "Mostrar descrição",
      "default": true
    }
  ],
  "presets": [
    {
      "name": "Novanity — Produto"
    }
  ]
}
{% endschema %}
