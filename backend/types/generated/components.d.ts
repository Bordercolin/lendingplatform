import type { Schema, Struct } from '@strapi/strapi';

export interface GlobalComponentsButton extends Struct.ComponentSchema {
  collectionName: 'components_global_components_buttons';
  info: {
    displayName: 'button';
  };
  attributes: {
    name: Schema.Attribute.String;
    onclick: Schema.Attribute.String;
  };
}

export interface GlobalComponentsNavigationLink extends Struct.ComponentSchema {
  collectionName: 'components_global_components_navigation_links';
  info: {
    description: '';
    displayName: 'link';
  };
  attributes: {
    name: Schema.Attribute.String;
    path: Schema.Attribute.String;
  };
}

export interface GlobalLayoutNavigationBar extends Struct.ComponentSchema {
  collectionName: 'components_global_layout_navigation_bars';
  info: {
    displayName: 'navigationBar';
  };
  attributes: {
    logo: Schema.Attribute.Media<'images' | 'files'>;
    navLink: Schema.Attribute.Component<
      'global-components.navigation-link',
      true
    >;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'global-components.button': GlobalComponentsButton;
      'global-components.navigation-link': GlobalComponentsNavigationLink;
      'global-layout.navigation-bar': GlobalLayoutNavigationBar;
    }
  }
}
